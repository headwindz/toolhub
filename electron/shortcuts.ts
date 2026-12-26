import { app, globalShortcut } from 'electron'
import { readFileSync, writeFileSync } from 'node:fs'
import { join } from 'node:path'

export function shortcuts(open: () => void) {
  const file = join(app.getPath('userData'), 'launcher-shortcut')
  let current = ''
  function register(value: string, save = true) {
    if (
      !/^(?:(?:Command|Control|Alt|Shift)\+){1,4}(?:Space|[A-Z0-9])$/.test(
        value
      ) ||
      !/(Command|Control|Alt)/.test(value)
    )
      return 'Use Command, Control or Option with a letter, digit or Space.'
    if (value === current) return ''
    if (['Command+K', 'Command+Q'].includes(value))
      return 'Toolhub already uses this shortcut.'
    try {
      if (!globalShortcut.register(value, open))
        return 'Shortcut unavailable. Try another combination.'
    } catch {
      return 'Invalid shortcut. Try another combination.'
    }
    if (save) {
      try {
        writeFileSync(file, value)
      } catch {
        globalShortcut.unregister(value)
        return 'Could not save the shortcut.'
      }
    }
    if (current) globalShortcut.unregister(current)
    current = value
    return ''
  }
  let saved = 'Alt+Space'
  try {
    saved = readFileSync(file, 'utf8')
  } catch {
    /* First launch */
  }
  const error = register(saved, false)
  return {
    register,
    error,
    get current() {
      return current
    },
  }
}
