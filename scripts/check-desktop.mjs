import { existsSync, readFileSync, writeFileSync, mkdirSync } from 'node:fs'
const html = readFileSync('out/index.html', 'utf8')
const routes = [...html.matchAll(/href="(\/tools\/[\w-]+)"/g)].map(
  (match) => match[1]
)
if (!routes.length || routes.length !== new Set(routes).size)
  throw Error('Missing or duplicate tool links')
for (const path of routes) {
  for (const extension of ['html', 'txt']) {
    if (!existsSync('out' + path + '.' + extension))
      throw Error('Missing export for ' + path)
  }
}
mkdirSync('build/electron', { recursive: true })
writeFileSync('build/electron/routes.json', JSON.stringify(routes))
console.log('Verified', routes.length, 'exported tools')
