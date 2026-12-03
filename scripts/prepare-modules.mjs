import { execFileSync } from 'node:child_process'
import { cpSync, existsSync, mkdirSync, readdirSync, rmSync } from 'node:fs'
import { join } from 'node:path'
import { fileURLToPath } from 'node:url'

const modules = fileURLToPath(new URL('../modulos/', import.meta.url))
const publicDirectory = fileURLToPath(new URL('../public/', import.meta.url))
const publicAssets = join(publicDirectory, 'modulos')
const downloads = join(publicDirectory, 'descargas')
for (const generated of [publicAssets, downloads]) {
  rmSync(generated, { recursive: true, force: true })
  mkdirSync(generated, { recursive: true })
}

for (const entry of readdirSync(modules, { withFileTypes: true })) {
  if (!entry.isDirectory()) continue
  const name = entry.name
  const assets = join(modules, name, 'assets')
  const target = join(publicAssets, name)
  const archive = join(downloads, name + '.zip')
  if (existsSync(assets)) cpSync(assets, target, { recursive: true })
  execFileSync('zip', ['-q', '-r', archive, name, '-x', '*/.DS_Store'], { cwd: modules })
}
