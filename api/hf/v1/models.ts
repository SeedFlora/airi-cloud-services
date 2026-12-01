import { CHAT_MODEL } from '../../_lib/hugging-face.js'
import { errorResponse, json, methodNotAllowed } from '../../_lib/http.js'
import { requireSession } from '../../_lib/supabase.js'

export default {
  async fetch(request: Request) {
    if (request.method !== 'GET')
      return methodNotAllowed('GET')

    try {
      await requireSession(request)
      return json({ object: 'list', data: [{ id: CHAT_MODEL, object: 'model', created: 0, owned_by: 'openai' }] })
    }
    catch (error) {
      return errorResponse(error)
    }
  },
}
