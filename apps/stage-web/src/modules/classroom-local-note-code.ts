export interface ClassroomNoteSource {
  id: string
  title: string
  content: string
  truncated: boolean
}

interface CodeReply {
  text: string
  sourceIds: string[]
}

const codeLabel = String.raw`(?<label>kode\s+(?:akses|praktikum)|(?:access|lab|practice)\s+code)`
const indonesianQuestion = new RegExp(String.raw`\b(?:apa(?:kah)?|berapa(?:kah)?|sebutkan|tuliskan)\s+${codeLabel}\b`, 'i')
const englishQuestion = new RegExp(String.raw`\b(?:what\s+is|what['’]s|tell\s+me)\s+(?:the\s+)?${codeLabel}\b`, 'i')
const noteReference = /\b(?:(?:menurut|berdasarkan|dari|di|dalam)\s+catatan|catatan\s+(?:saya|pribadi)|my\s+notes?|(?:according to|in|from)\s+the\s+notes?)\b/i
const assignment = new RegExp(String.raw`^\s*(?:[-*]\s+)?${codeLabel}\b(?<subject>[^:=]{0,72}?)(?:[:=]\s*|\s+(?:adalah|ialah|is)\s+)(?<value>\S.*)$`, 'i')
const firstCode = /^[\s"'“`*]*([a-z0-9]+(?:[-_][a-z0-9]+)*)(?=$|[\s"',;!?)}\]”`*]|\.(?:$|\s))/i
const codeTokens = /[a-z0-9]+(?:[-_][a-z0-9]+)*/gi
const topicStopWords = new Set(`
  apa apakah berapa berapakah sebutkan tuliskan kode akses praktikum simulasi
  catatan saya pribadi menurut berdasarkan dari di dalam untuk pada yang tolong
  what is s tell me the access lab practice code according to in from my note notes for please
`.trim().split(/\s+/))

function words(text: string) {
  return text.normalize('NFKC').toLowerCase().match(/[\p{L}\p{N}]+/gu) ?? []
}

function codeKind(label: string) {
  return /akses|access/i.test(label) ? 'access' : 'practice'
}

function looksLikeCode(value: string) {
  return value.length >= 3 && value.length <= 32 && /[a-z]/i.test(value) && /\d/.test(value)
}

export function referencesClassroomNotes(question: string) {
  return noteReference.test(question)
}

export function answerClassroomNoteCode(message: string, sources: readonly ClassroomNoteSource[]): CodeReply | undefined {
  const question = message.split(/\r?\n\[Context\]/, 1)[0]
  if (!referencesClassroomNotes(question))
    return undefined

  const englishLabel = englishQuestion.exec(question)?.groups?.label
  const label = englishLabel ?? indonesianQuestion.exec(question)?.groups?.label
  if (!label)
    return undefined

  const kind = codeKind(label)
  const topics = words(question).filter(word => !topicStopWords.has(word))
  const candidates = new Map<string, Set<string>>()
  for (const source of sources) {
    const clauses = source.content.split(/\r?\n|(?<=[.!?])\s+/)
    if (source.truncated)
      clauses.pop()
    for (const clause of clauses) {
      const match = assignment.exec(clause)?.groups
      if (!match || codeKind(match.label) !== kind)
        continue
      const sourceTopics = new Set(words(`${source.title} ${match.subject}`))
      if (topics.some(topic => !sourceTopics.has(topic)))
        continue
      const first = firstCode.exec(match.value)
      if (!first || !looksLikeCode(first[1]))
        continue
      // Competing values in the same statement are ambiguous too.
      const alternatives = match.value.slice(first[0].length).match(codeTokens) ?? []
      for (const code of [first[1], ...alternatives.filter(looksLikeCode)]) {
        const ids = candidates.get(code) ?? new Set<string>()
        ids.add(source.id)
        candidates.set(code, ids)
      }
    }
  }

  if (candidates.size !== 1) {
    return {
      text: englishLabel
        ? 'I could not verify a single code in the retrieved notes. Please specify the activity or note title.'
        : 'Saya belum bisa memastikan satu kode dari catatan yang ditemukan. Sebutkan kegiatan atau judul catatannya.',
      sourceIds: [],
    }
  }

  const [[code, ids]] = candidates
  return {
    text: englishLabel ? `The code in the retrieved note is \`${code}\`.` : `Kode pada catatan rujukan adalah \`${code}\`.`,
    sourceIds: [...ids],
  }
}
