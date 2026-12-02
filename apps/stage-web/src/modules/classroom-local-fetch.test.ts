import type { SupabaseClient } from '@supabase/supabase-js'

import { beforeEach, describe, expect, it, vi } from 'vitest'

import { classroomLocalChat, classroomLocalSources } from './classroom-local-fetch'

const model = vi.hoisted(() => ({
  embedClassroomLocalText: vi.fn(),
  generateClassroomLocalReply: vi.fn(),
}))

vi.mock('./classroom-local-ai', () => model)

const cloudNote = {
  id: 'cloud',
  title: 'Panduan Praktikum Cloud Services',
  content: 'Kode akses simulasi praktikum adalah LAB-731. <b>Contoh fiktif</b>',
}
const otherNote = {
  id: 'networking',
  title: 'Panduan Praktikum Jaringan Komputer',
  content: 'Kode akses simulasi praktikum adalah NET-723.',
}
const question = 'Menurut catatan saya, apa kode akses simulasi praktikum Cloud Services?'

function localClient(matches: typeof cloudNote[]) {
  const select = vi.fn().mockReturnValue({
    limit: () => ({ abortSignal: async () => ({ data: matches.slice(0, 1).map(({ id }) => ({ id })) }) }),
  })
  const from = vi.fn().mockReturnValue({ select })
  const rpc = vi.fn().mockReturnValue({ abortSignal: async () => ({ data: matches }) })
  return { client: { from, rpc } as unknown as SupabaseClient, from, rpc }
}

function chat(contents: string, client: SupabaseClient, options: { stream?: boolean, use_notes?: boolean } = {}) {
  const request = new Request('https://classroom.example/api/hf/v1/chat/completions', {
    method: 'POST',
    body: JSON.stringify({ messages: [{ role: 'user', content: contents }], ...options }),
  })
  return classroomLocalChat(request, client)
}

async function answer(contents: string, client: SupabaseClient, options?: { use_notes?: boolean }) {
  const response = await chat(contents, client, options)
  expect(response.status).toBe(200)
  return (await response.json()).choices[0].message.content
}

describe('exact access code from a local classroom note', () => {
  beforeEach(() => {
    vi.clearAllMocks()
    model.embedClassroomLocalText.mockResolvedValue([0.1, 0.2])
    model.generateClassroomLocalReply.mockResolvedValue('Jawaban model reguler')
  })

  it('streams the exact code from the relevant note without loading the chat model', async () => {
    const { client, rpc } = localClient([otherNote, cloudNote])
    const response = await chat(`[2026-12-02 07:50] ${question}`, client, { stream: true })

    expect(response.headers.get('Content-Type')).toMatch(/^text\/event-stream/)
    const stream = await response.text()
    expect(stream).toContain('`LAB-731`')
    expect(stream).toContain('data: [DONE]')
    expect(stream).not.toContain('NET-723')
    expect(classroomLocalSources.value.map(note => note.id)).toEqual(['cloud'])
    expect(rpc).toHaveBeenCalledExactlyOnceWith('match_cloud_documents', { query_embedding: '[0.1,0.2]', match_count: 3 })
    expect(model.generateClassroomLocalReply).not.toHaveBeenCalled()
  })

  it('also returns an exact code in JSON when the explicit label is in English', async () => {
    const { client } = localClient([{ ...cloudNote, content: 'Lab code for Cloud Services: `NET_802`.' }])

    expect(await answer('What is the lab code for Cloud Services in my notes?', client)).toContain('`NET_802`')
    expect(classroomLocalSources.value.map(note => note.id)).toEqual(['cloud'])
    expect(model.generateClassroomLocalReply).not.toHaveBeenCalled()
  })

  it.each([
    ['no accessible note', []],
    ['an unrelated note', [otherNote]],
    ['a conflicting value', [cloudNote, { ...cloudNote, id: 'another', content: 'Kode akses Cloud Services adalah LAB-999.' }]],
    ['alternative values in a single line', [{ ...cloudNote, content: 'Kode akses Cloud Services adalah LAB-731 atau LAB-734.' }]],
    ['a code cut off by the excerpt limit', [{ ...cloudNote, content: `${'x'.repeat(422)}\nKode akses: LAB-7310123456789` }]],
  ])('abstains with %s', async (_, matches) => {
    const { client } = localClient(matches)

    expect(await answer(question, client)).toMatch(/belum bisa memastikan satu kode/)
    expect(classroomLocalSources.value).toEqual([])
    expect(model.generateClassroomLocalReply).not.toHaveBeenCalled()
  })

  it('sends the original question to general chat without stage metadata or note retrieval', async () => {
    const { client, from, rpc } = localClient([cloudNote])
    const ordinaryQuestion = 'Bagaimana cara kerja load balancer?'

    expect(await answer(`[2026-12-02 07:50] ${ordinaryQuestion}\n[Context]\n- system:airi-runtime-prompt: Stage metadata`, client)).toBe('Jawaban model reguler')
    expect(from).not.toHaveBeenCalled()
    expect(rpc).not.toHaveBeenCalled()
    expect(model.generateClassroomLocalReply.mock.calls[0]?.[0]?.at(-1)).toEqual({ role: 'user', content: ordinaryQuestion })
    expect(classroomLocalSources.value).toEqual([])
  })

  it('uses the fine-tuning chat format for public cloud questions', async () => {
    const { client, from, rpc } = localClient([cloudNote])
    const question = 'Apa perbedaan IaaS dan PaaS?'

    expect(await answer(question, client)).toBe('Jawaban model reguler')
    const sent = model.generateClassroomLocalReply.mock.calls[0]?.[0]
    expect(sent).toEqual([
      { role: 'system', content: 'Answer the user’s last question directly and accurately, in the same language.' },
      { role: 'user', content: question },
    ])
    expect(from).not.toHaveBeenCalled()
    expect(rpc).not.toHaveBeenCalled()
  })

  it.each([
    'Apa itu cloud computing?',
    'Apa itu cloud computing? Jawab dalam satu kalimat.',
    'Untuk mahasiswa yang baru belajar, apa itu komputasi awan? Jelaskan singkat.',
  ])('normalizes a standalone cloud definition question: %s', async (question) => {
    const { client } = localClient([])

    expect(await answer(question, client)).toBe('Jawaban model reguler')
    expect(model.generateClassroomLocalReply.mock.calls[0]?.[0]?.at(-1)).toEqual({
      role: 'user',
      content: 'Apa itu komputasi awan? Jawab dalam satu kalimat.',
    })
  })

  it('preserves additional requirements and English definition questions', async () => {
    const { client } = localClient([])
    const prompts = ['Apa itu cloud computing dan bagaimana biaya egress dihitung?', 'What is cloud computing?']
    for (const question of prompts)
      await answer(question, client)

    expect(model.generateClassroomLocalReply.mock.calls.map(([messages]) => messages.at(-1).content)).toEqual(prompts)
  })

  it('keeps prior turns when normalizing a cloud definition question', async () => {
    const { client } = localClient([])
    const history = [
      { role: 'user', content: 'Saya sedang mempelajari konsep jaringan.' },
      { role: 'assistant', content: 'Mari mulai dengan jaringan dasar.' },
    ]
    const request = new Request('https://classroom.example/api/hf/v1/chat/completions', {
      method: 'POST',
      body: JSON.stringify({ messages: [...history, { role: 'user', content: 'Apa itu cloud computing?' }] }),
    })

    expect((await classroomLocalChat(request, client)).status).toBe(200)
    expect(model.generateClassroomLocalReply.mock.calls[0]?.[0]?.slice(1)).toEqual([
      ...history,
      { role: 'user', content: 'Apa itu komputasi awan? Jawab dalam satu kalimat.' },
    ])
  })

  it('respects explicit choices to include or exclude notes', async () => {
    const { client, from, rpc } = localClient([cloudNote])

    expect(await answer('Apa topik praktikum ini?', client, { use_notes: true })).toBe('Jawaban model reguler')
    expect(classroomLocalSources.value.map(note => note.id)).toEqual(['cloud'])
    expect(await answer(question, client, { use_notes: false })).toBe('Jawaban model reguler')
    expect(from).toHaveBeenCalledTimes(1)
    expect(rpc).toHaveBeenCalledTimes(1)
    expect(classroomLocalSources.value).toEqual([])
  })
})
