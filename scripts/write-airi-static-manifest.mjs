import { createHash } from 'node:crypto'
import { createReadStream } from 'node:fs'
import { readdir, stat, writeFile } from 'node:fs/promises'
import { join, relative, sep } from 'node:path'
import { fileURLToPath } from 'node:url'

const dist = fileURLToPath(new URL('../apps/stage-web/dist/', import.meta.url))
const manifest = 'airi-static-manifest.json'
const files = []

async function recordPublicFiles(directory) {
  const entries = await readdir(directory, { withFileTypes: true })
  for (const entry of entries) {
    const path = join(directory, entry.name)
    const relativePath = relative(dist, path).split(sep).join('/')
    // Export only runtime frontend output. Source maps can include the private source tree.
    if (entry.name.startsWith('.') || /codex/i.test(entry.name) || relativePath === manifest)
      continue
    if (entry.isDirectory()) {
      await recordPublicFiles(path)
      continue
    }
    if (!entry.isFile() || entry.name.endsWith('.map'))
      continue

    const hash = createHash('sha256')
    for await (const data of createReadStream(path))
      hash.update(data)
    files.push({ path: relativePath, size: (await stat(path)).size, sha256: hash.digest('hex') })
  }
}

await recordPublicFiles(dist)
if (!files.some(file => file.path === 'index.html'))
  throw new Error('AIRI static export requires the built stage-web index.html')

files.sort((left, right) => left.path.localeCompare(right.path))
await writeFile(join(dist, manifest), JSON.stringify({ version: 1, files }))
console.log(`Verified ${files.length} frontend files for the AIRI static manifest`)
