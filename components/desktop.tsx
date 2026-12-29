'use client'

import { useLanguage } from '@/components/language'
import { useRouter } from 'next/navigation'
import { useEffect, useRef, useState } from 'react'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { Launcher } from '@/components/tools-grid'
import { CategoryId } from '@/constants/categories'

type Panel = { launcher: true; choose(path: string): void; dismiss(): void }
type Main = {
  launcher: false
  save(value: string): Promise<string>
  listen(
    callback: (action: string, value: string, error: string) => void
  ): () => void
}
declare global {
  interface Window {
    toolhub?: Main | Panel
  }
}

export function Desktop({ children }: { children: React.ReactNode }) {
  const { t } = useLanguage()
  const router = useRouter()
  const [panel, setPanel] = useState<Panel>()
  const dialog = useRef<HTMLDialogElement>(null)
  const [shortcut, setShortcut] = useState('')
  const [error, setError] = useState('')
  useEffect(() => {
    const bridge = window.toolhub
    if (!bridge) return
    if (bridge.launcher) {
      setPanel(bridge)
      return
    }
    return bridge.listen((action, value, message) => {
      if (action === 'open') {
        dialog.current?.close()
        router.push(value)
      } else {
        setShortcut(value)
        setError(message)
        dialog.current?.showModal()
      }
    })
  }, [router])

  if (panel)
    return (
      <div className="desktop-panel">
        <Launcher
          activeCategory={CategoryId.All}
          close={panel.dismiss}
          chooseTool={panel.choose}
        />
      </div>
    )
  return (
    <>
      {children}
      <dialog
        ref={dialog}
        aria-labelledby="shortcut-label"
        className="desktop-settings"
      >
        <label id="shortcut-label" htmlFor="shortcut">
          {t("Launcher shortcut")}
        </label>
        <p className="text-muted-foreground text-sm">
          {t("Press a modifier with a letter, digit or Space.")}
        </p>
        <Input
          id="shortcut"
          readOnly
          placeholder={t("Press a shortcut")}
          value={shortcut.replace('Alt', 'Option').replaceAll('+', ' + ')}
          onKeyDown={(event) => {
            if (['Tab', 'Escape', 'Enter'].includes(event.key)) return
            event.preventDefault()
            if (['Alt', 'Control', 'Meta', 'Shift'].includes(event.key)) return
            const key = event.code.replace(/^(Key|Digit)/, '')
            if (
              !(event.metaKey || event.altKey || event.ctrlKey) ||
              !/^(Space|[A-Z0-9])$/.test(key)
            ) {
              setError(
                'Use Command, Control or Option with a letter, digit or Space.'
              )
              return
            }
            setError('')
            setShortcut(
              [
                event.metaKey && 'Command',
                event.ctrlKey && 'Control',
                event.altKey && 'Alt',
                event.shiftKey && 'Shift',
                key,
              ]
                .filter(Boolean)
                .join('+')
            )
          }}
        />
        {error && (
          <p role="alert" className="text-destructive text-sm">
            {error}
          </p>
        )}
        <div className="flex justify-end gap-2">
          <Button variant="outline" onClick={() => dialog.current?.close()}>
            {t("Cancel")}
          </Button>
          <Button
            disabled={!shortcut || !!error}
            onClick={async () => {
              const bridge = window.toolhub
              if (!bridge || bridge.launcher) return
              const message = await bridge.save(shortcut)
              if (message) setError(message)
              else dialog.current?.close()
            }}
          >
            {t("Save")}
          </Button>
        </div>
      </dialog>
    </>
  )
}
