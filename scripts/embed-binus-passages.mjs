import { execFileSync } from 'node:child_process'
import { readFile, writeFile } from 'node:fs/promises'
import { resolve } from 'node:path'
import { argv, execPath } from 'node:process'
import { fileURLToPath } from 'node:url'

import { binusEmbeddingModelPath, embedBinusQuery } from '../api/_lib/binus-embedding.js'
import { embeddingRepository, embeddingRevision } from './binus-embedding-model-manifest.mjs'

const [input, output] = argv.slice(2)
if (!input || !output || resolve(input) === resolve(output))
  throw new Error('Usage: node scripts/embed-binus-passages.mjs <source-json-path> <seed-json-path>')

const rows = JSON.parse(await readFile(input, 'utf8'))
if (!Array.isArray(rows) || rows.length < 1 || rows.length > 99)
  throw new Error('Provide a JSON array with 1–99 public passages.')

const slug = /^[a-z0-9][a-z0-9-]{0,63}$/
const ids = new Set()
for (const [index, row] of rows.entries()) {
  if (!row || typeof row.id !== 'string' || typeof row.topic_id !== 'string' || typeof row.phrase !== 'string')
    throw new Error(`Missing required passage fields in row ${index + 1}`)
  if (!slug.test(row.id) || !slug.test(row.topic_id) || ids.has(row.id))
    throw new Error(`Invalid or duplicate passage identifier in row ${index + 1}`)

  const length = [...row.phrase].length
  if (row.phrase !== row.phrase.trim() || length < 3 || length > 500)
    throw new Error(`Passage in row ${index + 1} must be trimmed and have 3–500 characters`)
  ids.add(row.id)
}

const stager = fileURLToPath(new URL('./stage-binus-embedding-model.mjs', import.meta.url))
execFileSync(execPath, [stager, '--verify', binusEmbeddingModelPath()], { stdio: 'inherit' })

const indexed = []
for (const { id, topic_id, phrase } of rows) {
  const embedding = await embedBinusQuery(phrase)
  indexed.push({ id, topic_id, phrase, embedding })
}

await writeFile(output, `${JSON.stringify({ p_rows: indexed })}\n`)
console.info(`Embedded ${indexed.length} passages using ${embeddingRepository}@${embeddingRevision}`)
