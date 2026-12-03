import { classroomChatBackend } from '../../_lib/classroom-chat.js'
import { errorResponse, json, methodNotAllowed, withClassroomCors } from '../../_lib/http.js'
import { requireSession } from '../../_lib/supabase.js'

export default {
  fetch: withClassroomCors('GET', async (request) => {
    if (request.method !== 'GET')
      return methodNotAllowed('GET')

    try {
      await requireSession(request)
      const backend = classroomChatBackend()
      return json({ object: 'list', data: [{ id: backend.model, object: 'model', created: 0, owned_by: backend.owner }] })
    }
    catch (error) {
      return errorResponse(error)
    }
  }),
}
