const {
  app,
  BrowserWindow,
  session,
  Menu,
  globalShortcut,
} = require('electron')
const { mkdtempSync } = require('node:fs')
const { tmpdir } = require('node:os')
const { join } = require('node:path')
const assert = require('node:assert/strict')
const { setTimeout: wait } = require('node:timers/promises')
app.setPath('userData', mkdtempSync(join(tmpdir(), 'toolhub-test-')))
app.on('web-contents-created', (_, contents) => {
  contents.on('console-message', (details) => {
    if (details.level === 'error') console.error(details.message.slice(0, 300))
  })
})
app
  .whenReady()
  .then(() => session.defaultSession.enableNetworkEmulation({ offline: true }))
const bundle = process.argv.includes('--packaged')
  ? join(
      __dirname,
      '../build/release',
      process.arch === 'arm64' ? 'mac-arm64' : 'mac',
      'Toolhub.app/Contents/Resources/app.asar/build/electron'
    )
  : join(__dirname, '../build/electron')
require(join(bundle, 'main.js'))
setTimeout(() => app.exit(1), 60000)
async function run() {
  await app.whenReady()
  await wait(1000)
  const windows = BrowserWindow.getAllWindows()
  const main = windows.find((w) => w.isResizable())
  const panel = windows.find((w) => !w.isResizable())
  const evaluate = (win, code) => win.webContents.executeJavaScript(code)
  async function until(win, code) {
    for (let i = 0; i < 60; i++) {
      if (await evaluate(win, code)) return
      await wait(100)
    }
    throw Error('Timed out: ' + code + ' at ' + win.webContents.getURL())
  }
  await until(panel, "!!document.querySelector('.desktop-panel')")
  Menu.getApplicationMenu()
    .items[0].submenu.items.find((item) => item.label === 'Settings…')
    .click()
  await until(main, "!!document.querySelector('dialog[open] #shortcut')")
  const shortcut = 'Control+Alt+Shift+J'
  assert.equal(await evaluate(main, `window.toolhub.save('${shortcut}')`), '')
  assert(globalShortcut.isRegistered(shortcut))
  assert(await evaluate(main, "window.toolhub.save('Command+Q')"))
  assert(globalShortcut.isRegistered(shortcut))
  await evaluate(main, "document.querySelector('dialog[open]').close()")
  main.close()
  await wait(150)
  assert(!main.isVisible())
  panel.show()
  await until(
    panel,
    "document.activeElement?.getAttribute('aria-label') === 'Search tools'"
  )
  await panel.webContents.insertText('json formatter')
  await until(
    panel,
    "document.querySelector('.tool-results a')?.pathname === '/tools/json-formatter'"
  )
  panel.webContents.sendInputEvent({ type: 'keyDown', keyCode: 'Down' })
  await until(panel, "!!document.querySelector('.highlighted')")
  panel.webContents.sendInputEvent({ type: 'keyDown', keyCode: 'Return' })
  await until(main, "!!document.querySelector('#json-input')")
  assert(main.isVisible())
  assert(!panel.isVisible())
  await evaluate(
    main,
    `(()=>{
 const input=document.querySelector('#json-input')
 Object.getOwnPropertyDescriptor(HTMLTextAreaElement.prototype,'value').set.call(input,'{"test":1}')
 input.dispatchEvent(new Event('input',{bubbles:true}))
 })()`
  )
  await wait(200)
  await evaluate(
    main,
    `Array.from(document.querySelectorAll('button')).find(el=>el.textContent.trim()==='Format').click()`
  )
  await until(
    main,
    `document.querySelector('#json-output')?.value.includes('"test": 1')`
  )
  console.log('Offline launcher and JSON formatting passed')
  for (const path of require(join(bundle, 'routes.json'))) {
    await main.loadURL('toolhub://app' + path)
    await until(
      main,
      "!!document.querySelector('main') && !document.body.innerText.includes('Application error')"
    )
  }
  console.log('All exported tools loaded')
}
run()
  .then(() => app.quit())
  .catch((error) => {
    console.error(error)
    app.exit(1)
  })
