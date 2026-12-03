import { env } from 'node:process'

/* eslint-disable no-restricted-syntax -- Native Node.js ESM requires the extensions. */
import { embedBinusQuery } from '../_lib/binus-embedding.js'
import { readBinusSearch, selectBinusTopic } from '../_lib/binus-search.js'
import { ApiError, errorResponse, json, methodNotAllowed, readJson, withClassroomCors } from '../_lib/http.js'
import { requireSession, reserveRequest, sessionData } from '../_lib/supabase.js'
/* eslint-enable no-restricted-syntax */

export default {
  fetch: withClassroomCors('POST', async (request) => {
    if (request.method !== 'POST')
      return methodNotAllowed('POST')

    try {
      const session = await requireSession(request)
      if (env.AIRI_BINUS_VECTOR_SEARCH !== '1')
        throw new ApiError(503, 'Pencarian materi BINUS belum tersedia.')

      const body = await readJson(request, 2_048)
      const query = typeof body.query === 'string' ? body.query.trim() : ''
      if (query.length < 8 || query.length > 320)
        throw new ApiError(400, 'Kirim pertanyaan sepanjang 8 hingga 320 karakter.')
      const search = readBinusSearch(query)
      if (!search)
        return json({ topic_id: null })

      await reserveRequest(session.userId)
      const signal = AbortSignal.any([request.signal, AbortSignal.timeout(10_000)])
      const vector = await embedBinusQuery(search.input, signal)
      signal.throwIfAborted()
      const rows = await sessionData('rpc/match_airi_binus_material', session, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ p_embedding: JSON.stringify(vector) }),
      })
      signal.throwIfAborted()
      return json({ topic_id: selectBinusTopic(rows, search.topic) })
    }
    catch (error) {
      return errorResponse(error instanceof ApiError ? error : new ApiError(503, 'Pencarian materi BINUS belum tersedia.'))
    }
  }),
}
