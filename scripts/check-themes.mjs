// Runs makeColors on every theme definition and reports what would stop the desktop app painting it.
// Usage: node scripts/check-themes.mjs <definitions.json> <make-colors.js>
// Prints { "<plugin>": { "blocked": [...], "notes": n } } or { "<plugin>": { "error": "..." } } as JSON.
import { readFileSync } from 'node:fs'
import { pathToFileURL } from 'node:url'

const [, , definitionsPath, helperPath] = process.argv
const { makeColors } = await import(pathToFileURL(helperPath).href)
const definitions = JSON.parse(readFileSync(definitionsPath, 'utf8'))
const report = {}

for (const [plugin, definition] of Object.entries(definitions)) {
  try {
    const { problems } = makeColors(definition)
    report[plugin] = {
      blocked: problems.filter(line => line.startsWith("Desktop won't paint")),
      notes: problems.length,
    }
  } catch (error) {
    report[plugin] = { error: String(error.message ?? error) }
  }
}

process.stdout.write(JSON.stringify(report))
