import { createHash, timingSafeEqual } from 'node:crypto'
import { ApiError, bearerToken, errorResponse, isRecord, methodNotAllowed } from './_lib/http.js'
import { readMetrics } from './_lib/supabase.js'

const outcomes = ['success', 'upstream_error', 'client_cancelled']

function hash(value: string) {
  return createHash('sha256').update(value).digest()
}

function metricNumber(value: unknown) {
  if ((typeof value === 'number' || typeof value === 'string') && /^\d+$/.test(String(value))) {
    const parsed = Number(value)
    if (Number.isFinite(parsed))
      return parsed
  }
  throw new ApiError(503, 'Bentuk data metrik tidak valid.')
}

export default {
  async fetch(request: Request) {
    if (request.method !== 'GET')
      return methodNotAllowed('GET')

    try {
      const secret = process.env.METRICS_TOKEN
      if (!secret)
        throw new ApiError(503, 'Token metrik belum dikonfigurasi.')
      const token = bearerToken(request)
      if (!token || !timingSafeEqual(hash(token), hash(secret)))
        throw new ApiError(401, 'Akses metrik ditolak.')

      const raw: unknown = await readMetrics()
      if (!isRecord(raw) || !Array.isArray(raw.results))
        throw new ApiError(503, 'Data metrik belum tersedia.')
      const results: unknown[] = raw.results
      const data = outcomes.map((outcome) => {
        const row = results.find(item => isRecord(item) && item.outcome === outcome)
        return isRecord(row)
          ? { outcome, count: metricNumber(row.count), milliseconds: metricNumber(row.duration_ms_sum) }
          : { outcome, count: 0, milliseconds: 0 }
      })
      const lines = [
        '# HELP airi_requests_total Completed chat requests by outcome.',
        '# TYPE airi_requests_total counter',
        ...data.map(row => `airi_requests_total{outcome="${row.outcome}"} ${row.count}`),
        '# HELP airi_request_duration_seconds Total chat request duration and number of recorded requests.',
        '# TYPE airi_request_duration_seconds summary',
        ...data.flatMap(row => [
          `airi_request_duration_seconds_count{outcome="${row.outcome}"} ${row.count}`,
          `airi_request_duration_seconds_sum{outcome="${row.outcome}"} ${row.milliseconds / 1000}`,
        ]),
        '',
      ]
      return new Response(lines.join('\n'), { headers: { 'Content-Type': 'text/plain; version=0.0.4; charset=utf-8', 'Cache-Control': 'no-store' } })
    }
    catch (error) {
      return errorResponse(error)
    }
  },
}
