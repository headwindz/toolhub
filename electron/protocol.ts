import { net, protocol } from 'electron'
import { existsSync } from 'node:fs'
import { join } from 'node:path'
import { pathToFileURL } from 'node:url'

export const home = 'toolhub://app/'

export function serveExport(root: string) {
  protocol.handle('toolhub', (request) => {
    if (!request.url.startsWith(home))
      return new Response(null, { status: 403 })
    let path: string
    try {
      path = decodeURIComponent(new URL(request.url).pathname)
    } catch {
      return new Response(null, { status: 400 })
    }
    if (
      path.includes('\\') ||
      path.includes('\0') ||
      path.split('/').includes('..')
    )
      return new Response(null, { status: 403 })
    const route = path.replace(/\/$/, '') || '/index'
    const file = join(root, route)
    const target = existsSync(file + '.html') ? file + '.html' : file
    return net
      .fetch(pathToFileURL(target).href)
      .catch(() => new Response(null, { status: 404 }))
  })
}
