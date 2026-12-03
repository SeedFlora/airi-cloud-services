import { createHash } from 'node:crypto'
import { createReadStream, createWriteStream } from 'node:fs'
import { mkdir, rename, rm, stat } from 'node:fs/promises'
import { dirname, join, resolve } from 'node:path'
import { argv, env } from 'node:process'
import { Readable, Transform } from 'node:stream'
import { pipeline } from 'node:stream/promises'
import { fileURLToPath } from 'node:url'

import { modelFiles, repo, revision } from './airi-cpu-model-manifest.mjs'

const [mode, suppliedPath] = argv.slice(2)
if (mode !== undefined && mode !== '--if-enabled' && (mode !== '--verify' || !suppliedPath))
  throw new Error('Usage: node scripts/stage-airi-cpu-model.mjs [--if-enabled | --verify <model path>]')

const modelRoot = suppliedPath ? resolve(suppliedPath) : fileURLToPath(new URL('../model/qwen/', import.meta.url))

async function matches(path, file) {
  const info = await stat(path).catch(error => error.code === 'ENOENT' ? undefined : Promise.reject(error))
  if (!info?.isFile() || info.size !== file.bytes)
    return false

  const hash = createHash('sha256')
  for await (const chunk of createReadStream(path))
    hash.update(chunk)
  return hash.digest('hex') === file.sha256
}

async function stage(file) {
  const path = join(modelRoot, file.path)
  if (await matches(path, file)) {
    console.info(`Verified ${file.path} (${file.bytes} bytes)`)
    return
  }
  if (mode === '--verify')
    throw new Error(`Fingerprint mismatch for ${file.path}`)

  const url = new URL(`/${repo}/resolve/${revision}/${file.path}`, 'https://huggingface.co')
  const response = await fetch(url, { signal: AbortSignal.timeout(420_000) })
  if (!response.ok || !response.body)
    throw new Error(`Model download failed for ${file.path} (HTTP ${response.status})`)

  await mkdir(dirname(path), { recursive: true })
  const temporary = `${path}.part`
  const hash = createHash('sha256')
  let bytes = 0
  const verify = new Transform({
    transform(chunk, encoding, done) {
      bytes += chunk.length
      if (bytes > file.bytes) {
        done(new Error(`Model download exceeds approved size for ${file.path}`))
        return
      }
      hash.update(chunk)
      done(null, chunk)
    },
  })
  try {
    console.info(`Downloading ${file.path} (${file.bytes} expected bytes)`)
    await pipeline(Readable.fromWeb(response.body), verify, createWriteStream(temporary))
    if (bytes !== file.bytes || hash.digest('hex') !== file.sha256)
      throw new Error(`Downloaded fingerprint mismatch for ${file.path}`)
    await rename(temporary, path)
    console.info(`Verified ${file.path} (${bytes} bytes)`)
  }
  finally {
    await rm(temporary, { force: true })
  }
}

if (mode === '--if-enabled' && env.AIRI_CLASSROOM_CHAT_BACKEND !== 'vercel-cpu') {
  console.info('Skipping CPU model staging because the server CPU backend is disabled.')
}
else {
  for (const file of modelFiles)
    await stage(file)
}
