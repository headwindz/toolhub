'use client'

import { useLanguage } from '@/components/language'
import { Check, ChevronDown, Download, Globe, Moon, Palette, Search, Sun } from 'lucide-react'
import { useEffect, useState } from 'react'
import { flushSync } from 'react-dom'
import Link from 'next/link'
import { useTheme } from 'next-themes'
import { Button } from '@/components/ui/button'
import * as Menu from '@radix-ui/react-dropdown-menu'

const palettes = {
  purple: 'Amethyst Purple',
  sunset: 'Sunset Orange',
  midnight: 'Midnight Blue',
  emerald: 'Emerald & Gold',
  sage: 'Earthy Sage & Stone',
}

function PalettePicker() {
  const { t } = useLanguage()
  const [palette, setPalette] = useState('purple')

  useEffect(() => {
    setPalette(document.documentElement.dataset.palette || 'purple')
  }, [])

  function choosePalette(value: string) {
    document.documentElement.dataset.palette = value
    setPalette(value)
    try {
      localStorage.setItem('toolhub-palette', value)
    } catch {
      // Keep the active palette when storage is unavailable.
    }
  }

  return (
    <Menu.Root>
      <Menu.Trigger asChild>
        <Button variant="ghost" size="icon" className="palette-picker" aria-label={t("Color theme")}>
          <Palette aria-hidden />
        </Button>
      </Menu.Trigger>
      <Menu.Portal>
        <Menu.Content
          align="end"
          sideOffset={6}
          collisionPadding={12}
          className="z-50 w-60 rounded-xl border bg-popover p-1.5 text-popover-foreground shadow-lg"
        >
          <Menu.Label className="px-2.5 py-1.5 text-base font-semibold text-foreground">
            {t("Color theme")}
          </Menu.Label>
          <Menu.RadioGroup value={palette} onValueChange={choosePalette}>
            {Object.entries(palettes).map(([id, label]) => (
              <Menu.RadioItem
                key={id}
                value={id}
                className="flex cursor-pointer items-center gap-2.5 rounded-lg px-2.5 py-2.5 text-sm outline-none data-[highlighted]:bg-accent data-[state=checked]:font-semibold"
              >
                <span className="palette-swatch" data-palette={id} aria-hidden />
                {t(label)}
                <Menu.ItemIndicator className="ml-auto text-primary">
                  <Check size={16} />
                </Menu.ItemIndicator>
              </Menu.RadioItem>
            ))}
          </Menu.RadioGroup>
        </Menu.Content>
      </Menu.Portal>
    </Menu.Root>
  )
}

type HeaderProps = {
  onSearch?: () => void
}

export function Header({ onSearch }: HeaderProps) {
  const { t } = useLanguage()
  const { resolvedTheme, setTheme } = useTheme()
  function selectTheme(event: React.MouseEvent<HTMLButtonElement>, next: 'light' | 'dark') {
    if (next === resolvedTheme) return
    const page = document as Document & {
      startViewTransition?: (update: () => void) => unknown
    }
    if (
      !page.startViewTransition ||
      window.matchMedia('(prefers-reduced-motion: reduce)').matches
    ) {
      setTheme(next)
      return
    }

    const { left, top, width, height } =
      event.currentTarget.getBoundingClientRect()
    document.documentElement.style.setProperty(
      '--theme-origin',
      `${left + width / 2}px ${top + height / 2}px`
    )
    page.startViewTransition(() => flushSync(() => setTheme(next)))
  }

  return (
    <header className="site-header">
      <Link
        href="/"
        className="flex items-center gap-2 text-2xl font-bold tracking-tight"
      >
        <img className="shrink-0" src="/icon.svg" width="32" height="32" alt="" />
        <span className={onSearch ? "max-[455px]:sr-only" : "max-[415px]:sr-only"}>Toolhub</span>
      </Link>
      {onSearch && (
        <Button
          className="switcher-trigger transition-colors"
          variant="ghost"
          onClick={onSearch}
          aria-label={t("Search tools")}
        >
          <Search />
          <span className="hidden sm:inline">{t("Search tools")}</span>
          <kbd className="hidden sm:inline">⌘ K</kbd>
        </Button>
      )}
      <div className="flex items-center gap-1">
        {process.env.NEXT_PUBLIC_DESKTOP !== '1' && <MacDownloads />}
        <Button asChild variant="ghost" size="icon" className="repository-link">
          <a
            href="https://github.com/headwindz/toolhub"
            target="_blank"
            rel="noopener noreferrer"
            aria-label={t("GitHub repository")}
          >
            <svg
              viewBox="0 0 16 16"
              fill="currentColor"
              aria-hidden="true"
              xmlns="http://www.w3.org/2000/svg"
            >
              <path d="M8 0C3.58 0 0 3.58 0 8c0 3.54 2.29 6.53 5.47 7.59.4.07.55-.17.55-.38 0-.19-.01-.82-.01-1.49-2.01.37-2.53-.49-2.69-.94-.09-.23-.48-.94-.82-1.13-.28-.15-.68-.52-.01-.53.63-.01 1.08.58 1.23.82.72 1.21 1.87.87 2.33.66.07-.52.28-.87.51-1.07-1.78-.2-3.64-.89-3.64-3.95 0-.87.31-1.59.82-2.15-.08-.2-.36-1.02.08-2.12 0 0 .67-.21 2.2.82A7.65 7.65 0 0 1 8 3.86c.68 0 1.36.09 2 .27 1.53-1.04 2.2-.82 2.2-.82.44 1.1.16 1.92.08 2.12.51.56.82 1.27.82 2.15 0 3.07-1.87 3.75-3.65 3.95.29.25.54.73.54 1.48 0 1.07-.01 1.93-.01 2.2 0 .21.15.46.55.38A8.01 8.01 0 0 0 16 8c0-4.42-3.58-8-8-8Z" />
            </svg>
          </a>
        </Button>
        <LanguageSwitcher />
        <PalettePicker />
        <div className="theme-toggle" role="group" aria-label={t("Theme")}>
          {(['light', 'dark'] as const).map((mode) => (
            <button
              key={mode}
              aria-label={mode === 'light' ? t("Light mode") : t("Dark mode")}
              aria-pressed={resolvedTheme === mode}
              onClick={(event) => selectTheme(event, mode)}
            >
              {mode === 'light' ? <Sun aria-hidden /> : <Moon aria-hidden />}
            </button>
          ))}
        </div>
      </div>
    </header>
  )
}

const languages = { en: 'English', 'zh-CN': '简体中文' }

function LanguageSwitcher() {
  const { zh, toggle } = useLanguage()
  const locale = zh ? 'zh-CN' : 'en'

  return (
    <Menu.Root>
      <Menu.Trigger
        aria-label={zh ? '语言：中文' : 'Language: English'}
        className="language-switcher inline-flex cursor-pointer items-center gap-1.5 px-3 text-sm font-medium max-[340px]:gap-1 max-[340px]:px-2 max-[340px]:text-xs transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-current"
      >
        <Globe size={14} aria-hidden="true" />
        <span className="max-[375px]:sr-only">{locale === 'zh-CN' ? '中文' : languages[locale]}</span>
        <ChevronDown size={14} aria-hidden="true" />
      </Menu.Trigger>
      <Menu.Portal>
        <Menu.Content
          align="end"
          sideOffset={6}
          collisionPadding={8}
          className="z-[51] w-36 rounded-xl border border-border/60 bg-popover p-1 text-sm text-popover-foreground shadow-lg"
        >
          <Menu.RadioGroup
            value={locale}
            onValueChange={(language) => {
              if (language !== locale) toggle()
            }}
          >
            {Object.entries(languages).map(([language, name]) => (
              <Menu.RadioItem
                key={language}
                value={language}
                lang={language}
                className="flex h-8 cursor-pointer items-center justify-between rounded-lg px-3 outline-none data-[state=checked]:text-primary data-[highlighted]:bg-accent"
              >
                {name}
                <Menu.ItemIndicator>
                  <Check size={14} aria-hidden="true" />
                </Menu.ItemIndicator>
              </Menu.RadioItem>
            ))}
          </Menu.RadioGroup>
        </Menu.Content>
      </Menu.Portal>
    </Menu.Root>
  )
}

type Release = {
  tag_name: string
  prerelease: boolean
  assets: { name: string; browser_download_url: string }[]
}

function MacDownloads() {
  const { t } = useLanguage()
  const [status, setStatus] = useState('Checking for downloads…')
  const [unsigned, setUnsigned] = useState(false)
  const [assets, setAssets] = useState<Release['assets']>([])

  async function checkRelease(open: boolean) {
    if (!open || assets.length) return
    setStatus('Checking for downloads…')
    try {
      const response = await fetch('https://api.github.com/repos/headwindz/toolhub/releases')
      if (!response.ok) throw new Error()
      const releases: Release[] = await response.json()
      const release = releases.find(r => !r.prerelease && r.tag_name.startsWith('desktop-v'))
      setUnsigned(release?.tag_name.endsWith('-unsigned') ?? false)
      setAssets(release?.assets.filter(asset => /-(arm64|x64)\.dmg$/.test(asset.name)) ?? [])
      setStatus('No macOS release yet')
    } catch {
      setStatus('Check GitHub for downloads')
    }
  }

  const itemClass = 'block rounded-lg px-3 py-2 outline-none data-[highlighted]:bg-accent'
  return (
    <Menu.Root onOpenChange={checkRelease}>
      <Menu.Trigger asChild>
        <Button variant="ghost" size="sm" aria-label={t("Download for macOS")}>
          <Download aria-hidden />
          <span className="hidden lg:inline">{t("Download for macOS")}</span>
        </Button>
      </Menu.Trigger>
      <Menu.Portal>
        <Menu.Content align="end" sideOffset={6} collisionPadding={8}
          className="z-50 rounded-xl border bg-popover p-1 text-sm text-popover-foreground shadow-lg">
          <Menu.Label className="px-3 py-2 font-semibold">Toolhub · macOS</Menu.Label>
          {unsigned && assets.length > 0 && (
            <p className="max-w-60 px-3 py-1 text-xs text-muted-foreground">
              {t("Unsigned and unnotarized. macOS may block the app.")}
            </p>
          )}
          {!assets.length && <div role="status" className="px-3 py-2 text-muted-foreground">{t(status)}</div>}
          {['arm64', 'x64'].map(arch => {
            const dmg = assets.find(asset => asset.name.endsWith(`-${arch}.dmg`))
            return dmg && (
              <Menu.Item key={arch} asChild>
                <a className={itemClass} href={dmg.browser_download_url}>
                  {arch === 'arm64' ? 'Apple Silicon' : 'Intel'} (.dmg)
                </a>
              </Menu.Item>
            )
          })}
          <Menu.Item asChild>
            <a className={itemClass} href="https://github.com/headwindz/toolhub/releases" target="_blank" rel="noopener noreferrer">
              {t("View releases on GitHub")} ↗
            </a>
          </Menu.Item>
        </Menu.Content>
      </Menu.Portal>
    </Menu.Root>
  )
}
