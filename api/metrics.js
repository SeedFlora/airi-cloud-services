import { createHash, timingSafeEqual } from 'node:crypto'
import { ApiError, bearerToken, errorResponse, isRecord, methodNotAllowed } from './_lib/http.js'
import { readMetrics } from './_lib/supabase.js'

const outcomes = ['success', 'upstream_error', 'client_cancelled']

function hash(value) {
  return createHash('sha256').update(value).digest()
}

function metricNumber(value) {
  if ((typeof value === 'number' || typeof value === 'string') && /^\d+$/.test(String(value))) {
    const parsed = Number(value)
    if (Number.isFinite(parsed))
      return parsed
  }
  throw new ApiError(503, 'Bentuk data metrik tidak valid.')
}

export default {
  async fetch(request) {
    if (request.method !== 'GET')
      return methodNotAllowed('GET')

    try {
      const secret = process.env.METRICS_TOKEN
      if (!secret)
        throw new ApiError(503, 'Token metrik belum dikonfigurasi.')
      const token = bearerToken(request)
      if (!token || !timingSafeEqual(hash(token), hash(secret)))
        throw new ApiError(401, 'Akses metrik ditolak.')

      const scrapeStarted = process.hrtime.bigint()
      const scrapeCpuStarted = process.cpuUsage()
      const raw = await readMetrics()
      if (!isRecord(raw) || !Array.isArray(raw.results))
        throw new ApiError(503, 'Data metrik belum tersedia.')
      const results = raw.results
      const data = outcomes.map((outcome) => {
        const row = results.find(item => isRecord(item) && item.outcome === outcome)
        return isRecord(row)
          ? { outcome, count: metricNumber(row.count), milliseconds: metricNumber(row.duration_ms_sum) }
          : { outcome, count: 0, milliseconds: 0 }
      })
      const residentMemory = process.memoryUsage.rss()
      const cpuUsed = process.cpuUsage(scrapeCpuStarted)
      const scrapeSeconds = Number(process.hrtime.bigint() - scrapeStarted) / 1e9
      const cpuCoresUsed = (cpuUsed.user + cpuUsed.system) / 1e6 / scrapeSeconds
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
        '# HELP airi_metrics_process_cpu_cores CPU seconds per wall second in the sampled Node.js process during this collection.',
        '# TYPE airi_metrics_process_cpu_cores gauge',
        `airi_metrics_process_cpu_cores ${cpuCoresUsed}`,
        '# HELP airi_metrics_process_resident_memory_bytes Resident memory of the sampled Node.js process.',
        '# TYPE airi_metrics_process_resident_memory_bytes gauge',
        `airi_metrics_process_resident_memory_bytes ${residentMemory}`,
        '# HELP airi_metrics_collection_duration_seconds Wall time spent collecting AIRI metrics after authorization.',
        '# TYPE airi_metrics_collection_duration_seconds gauge',
        `airi_metrics_collection_duration_seconds ${scrapeSeconds}`,
        '',
      ]
      return new Response(lines.join('\n'), { headers: { 'Content-Type': 'text/plain; version=0.0.4; charset=utf-8', 'Cache-Control': 'no-store' } })
    }
    catch (error) {
      return errorResponse(error)
    }
  },
}
