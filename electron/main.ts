import {
  app,
  BrowserWindow,
  globalShortcut,
  ipcMain,
  Menu,
  protocol,
  screen,
  shell,
} from 'electron'
import { join } from 'node:path'
import { readFileSync } from 'node:fs'
import { home, serveExport } from './protocol'
import { shortcuts } from './shortcuts'

protocol.registerSchemesAsPrivileged([
  {
    scheme: 'toolhub',
    privileges: {
      standard: true,
      secure: true,
      supportFetchAPI: true,
      corsEnabled: true,
    },
  },
])

let quitting = false
app.on('before-quit', () => {
  quitting = true
})
app.on('will-quit', () => globalShortcut.unregisterAll())

function createWindow(launcher: boolean) {
  const win = new BrowserWindow({
    width: launcher ? 660 : 1120,
    height: launcher ? 420 : 800,
    show: false,
    frame: !launcher,
    resizable: !launcher,
    alwaysOnTop: launcher,
    ...(launcher && { type: 'panel' }),
    webPreferences: {
      preload: join(__dirname, 'preload.js'),
      sandbox: true,
      contextIsolation: true,
      nodeIntegration: false,
      additionalArguments: launcher ? ['--toolhub-launcher'] : [],
    },
  })
  win.on('close', (event) => {
    if (quitting) return
    event.preventDefault()
    win.hide()
  })
  function external(url: string) {
    if (/^https?:\/\//i.test(url)) void shell.openExternal(url)
  }
  win.webContents.setWindowOpenHandler(({ url }) => {
    external(url)
    return { action: 'deny' }
  })
  win.webContents.on('will-navigate', (event, url) => {
    if (url.startsWith(home)) return
    event.preventDefault()
    external(url)
  })
  return win
}

function start() {
  const root = join(__dirname, '..', '..', 'out')
  serveExport(root)
  const routes = new Set<string>(
    JSON.parse(readFileSync(join(__dirname, 'routes.json'), 'utf8'))
  )
  const main = createWindow(false)
  const panel = createWindow(true)
  panel.setVisibleOnAllWorkspaces(true, { visibleOnFullScreen: true })
  panel.on('blur', () => panel.hide())
  function showMain() {
    panel.hide()
    if (main.isMinimized()) main.restore()
    main.show()
    main.focus()
  }
  const keys = shortcuts(() => {
    if (panel.isVisible()) return panel.hide()
    const { x, y, width, height } = screen.getDisplayNearestPoint(
      screen.getCursorScreenPoint()
    ).workArea
    panel.setPosition(
      Math.round(x + (width - 660) / 2),
      Math.round(y + (height - 420) / 3)
    )
    panel.show()
    panel.focus()
  })
  function settings(error = '') {
    showMain()
    main.webContents.send('desktop', 'settings', keys.current, error)
  }
  Menu.setApplicationMenu(
    Menu.buildFromTemplate([
      {
        label: 'Toolhub',
        submenu: [
          { role: 'about' },
          {
            label: 'Settings…',
            accelerator: 'Command+,',
            click: () => settings(),
          },
          { type: 'separator' },
          { role: 'hide' },
          { role: 'quit' },
        ],
      },
      { role: 'editMenu' },
      { role: 'viewMenu' },
      { role: 'windowMenu' },
    ])
  )
  ipcMain.on('ready', (event) => {
    if (event.sender !== main.webContents) return
    if (keys.error) {
      settings(keys.error)
      keys.error = ''
    }
  })
  ipcMain.handle('save-shortcut', (event, value) => {
    if (event.sender !== main.webContents || typeof value !== 'string')
      return 'Invalid shortcut.'
    return keys.register(value)
  })
  ipcMain.on('dismiss', (event) => {
    if (event.sender === panel.webContents) panel.hide()
  })
  ipcMain.on('choose', (event, path) => {
    if (event.sender !== panel.webContents || !routes.has(path)) return
    showMain()
    main.webContents.send('desktop', 'open', path, '')
  })
  app.on('activate', showMain)
  app.on('second-instance', showMain)
  main.once('ready-to-show', showMain)
  void main.loadURL(home)
  void panel.loadURL(home)
}

if (app.requestSingleInstanceLock()) void app.whenReady().then(start)
else app.quit()
