import { embed } from './_lib/hugging-face.js'
import { ApiError, errorResponse, isRecord, json, methodNotAllowed, readJson, withClassroomCors } from './_lib/http.js'
import { requireSession, reserveRequest, sessionData } from './_lib/supabase.js'

export default {
  fetch: withClassroomCors('POST', async (request) => {
    if (request.method !== 'POST')
      return methodNotAllowed('POST')

    try {
      const session = await requireSession(request)
      const body = await readJson(request, 18_000)
      const title = typeof body.title === 'string' ? body.title.trim() : ''
      const content = typeof body.content === 'string' ? body.content.trim() : ''
      if (!title || title.length > 120 || !content || content.length > 4000)
        throw new ApiError(400, 'Judul maksimum 120 karakter dan isi maksimum 4.000 karakter.')

      await reserveRequest(session.userId)
      const vector = await embed(`${title}\n${content}`, request.signal)
      const rows = await sessionData('cloud_documents?select=id,title,created_at', session, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json', Prefer: 'return=representation' },
        body: JSON.stringify({ title, content, embedding: JSON.stringify(vector) }),
      })
      if (!Array.isArray(rows) || !isRecord(rows[0]))
        throw new ApiError(503, 'Penyimpanan catatan tidak dapat dikonfirmasi.')
      return json(rows[0], 201)
    }
    catch (error) {
      return errorResponse(error)
    }
  }),
}
