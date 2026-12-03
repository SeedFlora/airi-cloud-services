import { createHash } from 'node:crypto'
import { createReadStream, createWriteStream } from 'node:fs'
import { mkdir, rename, rm, stat } from 'node:fs/promises'
import { dirname, join, resolve } from 'node:path'
import { argv, env } from 'node:process'
import { Readable, Transform } from 'node:stream'
import { pipeline } from 'node:stream/promises'
import { fileURLToPath } from 'node:url'

import { embeddingFiles, embeddingRepository, embeddingRevision } from './binus-embedding-model-manifest.mjs'

const [mode, location] = argv.slice(2)
if (mode !== undefined && mode !== '--if-enabled' && (mode !== '--verify' || !location))
  throw new Error('Usage: node scripts/stage-binus-embedding-model.mjs [--if-enabled | --verify <model path>]')

const modelPath = mode === '--verify' ? resolve(location) : fileURLToPath(new URL('../model/binus-embedding/', import.meta.url))

async function isVerified(path, file) {
  const info = await stat(path).catch(error => error.code === 'ENOENT' ? undefined : Promise.reject(error))
  if (!info?.isFile() || info.size !== file.bytes)
    return false

  const hash = createHash('sha256')
  for await (const chunk of createReadStream(path))
    hash.update(chunk)
  return hash.digest('hex') === file.sha256
}

async function stage(file) {
  const destination = join(modelPath, file.path)
  if (await isVerified(destination, file)) {
    console.info(`Verified Granite ${file.path} (${file.bytes} bytes)`)
    return
  }
  if (mode === '--verify')
    throw new Error(`Granite fingerprint mismatch for ${file.path}`)

  const origin = 'https://huggingface.co'
  const url = new URL(`/${file.repository ?? embeddingRepository}/resolve/${file.revision ?? embeddingRevision}/${file.path}`, origin)
  const response = await fetch(url, { signal: AbortSignal.timeout(180_000) })
  if (!response.ok || !response.body)
    throw new Error(`Granite download failed for ${file.path} (HTTP ${response.status})`)

  const digest = createHash('sha256')
  let total = 0
  const validate = new Transform({
    transform(chunk, _encoding, done) {
      total += chunk.length
      if (total > file.bytes) {
        done(new Error(`Granite download exceeds approved size for ${file.path}`))
        return
      }
      digest.update(chunk)
      done(null, chunk)
    },
  })

  await mkdir(dirname(destination), { recursive: true })
  const temporary = `${destination}.part`
  try {
    console.info(`Downloading Granite ${file.path} (${file.bytes} expected bytes)`)
    await pipeline(Readable.fromWeb(response.body), validate, createWriteStream(temporary))
    if (total !== file.bytes || digest.digest('hex') !== file.sha256)
      throw new Error(`Downloaded Granite fingerprint mismatch for ${file.path}`)
    await rename(temporary, destination)
    console.info(`Verified Granite ${file.path} (${total} bytes)`)
  }
  finally {
    await rm(temporary, { force: true })
  }
}

if (mode === '--if-enabled' && env.AIRI_BINUS_VECTOR_SEARCH !== '1') {
  console.info('Skipping Granite staging because BINUS vector search is disabled.')
}
else {
  for (const file of embeddingFiles)
    await stage(file)
}
