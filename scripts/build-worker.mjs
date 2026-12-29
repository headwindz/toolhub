import { readFileSync, readdirSync, writeFileSync } from 'node:fs'

const build = readFileSync('.next/BUILD_ID', 'utf8').trim()
const { routes } = JSON.parse(readFileSync('.next/prerender-manifest.json', 'utf8'))
const assets = readdirSync('.next/static', { recursive: true })
  .filter((file) => /\.(js|css|woff2?|wasm)$/.test(file))
  .map((file) => '/_next/static/' + file.replaceAll('\\', '/'))

const urls = [
  ...Object.keys(routes).filter((path) => /^\/(tools\/|category\/|$)/.test(path)),
  ...assets,
  '/manifest.webmanifest',
  '/favicon.svg',
  '/icon.svg',
  '/folds.webp',
  '/icon-180.png',
  '/icon-192.png',
  '/icon-512.png',
]

writeFileSync('public/sw.js', [
  `const cacheName = ${JSON.stringify('toolhub-' + build)}`,
  `const urls = ${JSON.stringify(urls)}`,
  readFileSync('scripts/service-worker.js', 'utf8'),
].join('\n'))
