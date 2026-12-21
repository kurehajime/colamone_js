import { execFileSync } from 'node:child_process'
import { readFileSync } from 'node:fs'

// Check the JavaScript after vite-plugin-singlefile has embedded it in the HTML.
const html = readFileSync('docs/index.html', 'utf8')
const script = html.match(/<script\b[^>]*\btype=["']module["'][^>]*>([\s\S]*?)<\/script>/i)?.[1]
if (!script?.trim()) {
  throw new Error('Missing inline module in docs/index.html')
}

execFileSync(process.execPath, ['--input-type=module', '--check'], {
  input: script,
  stdio: ['pipe', 'inherit', 'inherit']
})
