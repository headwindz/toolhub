import { contextBridge, ipcRenderer } from 'electron'

const launcher = process.argv.includes('--toolhub-launcher')
contextBridge.exposeInMainWorld(
  'toolhub',
  launcher
    ? {
        launcher: true,
        choose: (path: string) => ipcRenderer.send('choose', path),
        dismiss: () => ipcRenderer.send('dismiss'),
      }
    : {
        launcher: false,
        save: (value: string) => ipcRenderer.invoke('save-shortcut', value),
        listen(
          callback: (action: string, value: string, error: string) => void
        ) {
          const receive = (
            _event: Electron.IpcRendererEvent,
            action: string,
            value: string,
            error: string
          ) => callback(action, value, error)
          ipcRenderer.on('desktop', receive)
          ipcRenderer.send('ready')
          return () => ipcRenderer.removeListener('desktop', receive)
        },
      }
)
