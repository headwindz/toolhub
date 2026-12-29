'use client'

import { useLanguage } from '@/components/language'
import { useEffect, useLayoutEffect, useRef, useState } from 'react'
import Link from 'next/link'
import { LayoutGrid, Search, X } from 'lucide-react'
import { categories, CategoryId } from '@/constants/categories'
import { tools } from '@/constants/tools'
import { Header } from '@/components/header'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { searchTools } from '@/lib/tool-search'

const tones = [
  '#b7a1ff',
  '#66dfd2',
  '#89bcff',
  '#ffa49c',
  '#ed9df4',
  '#ffd888',
  '#92e5ae',
]
const iconColors = new Map(
  tools.map((t, i) => [t.href, tones[i % tones.length]])
)
const sections = [CategoryId.All, ...new Set(tools.map((t) => t.category))].map(
  (id) => categories.find((c) => c.id === id)!
)

function useShortcut(action: () => void) {
  useEffect(() => {
    function shortcut(e: KeyboardEvent) {
      if ((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === 'k') {
        e.preventDefault()
        action()
      }
    }
    window.addEventListener('keydown', shortcut)
    return () => window.removeEventListener('keydown', shortcut)
  }, [action])
}

export function ToolSwitcher() {
  const { t } = useLanguage()
  const dialog = useRef<HTMLDialogElement>(null)
  const [open, setOpen] = useState(false)
  function show() {
    setOpen(true)
    if (!dialog.current?.open) dialog.current?.showModal()
  }
  useShortcut(show)
  return (
    <>
      <Header onSearch={show} />
      <dialog
        ref={dialog}
        aria-label={t("Switch tools")}
        onClose={() => setOpen(false)}
        onClick={(e) => {
          if (e.target === dialog.current) dialog.current.close()
        }}
      >
        {open && (
          <Launcher
            activeCategory={CategoryId.All}
            close={() => dialog.current?.close()}
          />
        )}
      </dialog>
    </>
  )
}

export function ToolsGrid({ activeCategory }: { activeCategory: CategoryId }) {
  return <Launcher activeCategory={activeCategory} />
}

export function Launcher({
  chooseTool,
  activeCategory,
  close,
}: {
  activeCategory: CategoryId
  chooseTool?: (path: string) => void
  close?: () => void
}) {
  const { t } = useLanguage()
  const [query, setQuery] = useState('')
  const [dialogCategory, setDialogCategory] = useState(CategoryId.All)
  const category = close ? dialogCategory : activeCategory
  const [selected, setSelected] = useState(-1)
  const input = useRef<HTMLInputElement>(null)
  const list = useRef<HTMLDivElement>(null)
  const label = sections.find((c) => c.id === category)?.name
  const visible = searchTools(query).filter(
    (tool) => category === CategoryId.All || tool.category === category
  )
  useShortcut(() => input.current?.select())
  useEffect(() => {
    input.current?.focus()
  }, [activeCategory])
  useLayoutEffect(() => {
    setQuery('')
  }, [activeCategory])
  useLayoutEffect(() => {
    setSelected(-1)
    list.current?.scrollTo(0, 0)
  }, [query, category])
  useEffect(() => {
    if (selected >= 0)
      list.current
        ?.querySelectorAll('a')
        [selected]?.scrollIntoView({ block: 'nearest' })
  }, [selected])
  function categoryUrl(id: CategoryId) {
    return id === CategoryId.All ? '/' : '/category/' + id
  }
  function choose(id: CategoryId) {
    if (close) setDialogCategory(id)
    else if (location.pathname !== categoryUrl(id))
      window.history.pushState(null, '', categoryUrl(id))
    input.current?.focus()
    setQuery('')
  }
  useEffect(() => {
    if (!chooseTool) return
    const focus = () => {
      setQuery('')
      setSelected(-1)
      list.current?.scrollTo(0, 0)
      input.current?.focus()
    }
    const dismiss = (event: KeyboardEvent) => {
      if (event.key === 'Escape' && !event.isComposing) close?.()
    }
    window.addEventListener('focus', focus)
    window.addEventListener('keydown', dismiss)
    return () => {
      window.removeEventListener('focus', focus)
      window.removeEventListener('keydown', dismiss)
    }
  }, [chooseTool, close])
  const panel = (
    <div className="launcher">
      <span className="sr-only" id="launcher-instructions">
        {t("Use the up and down arrows to select a tool. Press Enter to open it.")}
      </span>
      <span className="sr-only" role="status">
        {t(visible[selected]?.name ?? '')}
      </span>
      <div className="finder">
        <Search aria-hidden />
        <Input
          ref={input}
          aria-label={t("Search tools")}
          placeholder={t("Search tools or tasks…")}
          aria-keyshortcuts="Meta+K Control+K"
          aria-describedby="launcher-instructions"
          value={query}
          onChange={(e) => setQuery(e.target.value)}
          onKeyDown={(e) => {
            if (e.nativeEvent.isComposing) return
            if (e.key === 'Escape' && query) {
              e.preventDefault()
              setQuery('')
            }
            if (e.key === 'Enter') {
              e.preventDefault()
              list.current
                ?.querySelectorAll('a')
                [Math.max(0, selected)]?.click()
            }
            if (
              visible.length &&
              (e.key === 'ArrowDown' || e.key === 'ArrowUp')
            ) {
              e.preventDefault()
              const step = e.key === 'ArrowDown' ? 1 : -1
              setSelected(
                selected < 0
                  ? step === 1
                    ? 0
                    : visible.length - 1
                  : (selected + step + visible.length) % visible.length
              )
            }
          }}
        />
        {query ? (
          <Button
            variant="ghost"
            size="icon"
            aria-label={t("Clear search")}
            onClick={() => {
              setQuery('')
              input.current?.focus()
            }}
          >
            <X />
          </Button>
        ) : (
          !close && <kbd>⌘ K</kbd>
        )}
        {close && !query && (
          <Button
            variant="ghost"
            size="icon"
            aria-label={t("Close launcher")}
            onClick={close}
          >
            <X />
          </Button>
        )}
      </div>
      <nav aria-label={t("Categories")}>
        {sections.map(({ id, name, icon }) => {
          const Icon = id === CategoryId.All ? LayoutGrid : icon
          const content = (
            <>
              <Icon aria-hidden />
              {id === CategoryId.All ? t("All tools") : t(name)}
            </>
          )
          const active = id === category
          return close ? (
            <button
              key={id}
              aria-pressed={active}
              onClick={() => choose(id)}
            >
              {content}
            </button>
          ) : (
            <Link
              key={id}
              href={categoryUrl(id)}
              prefetch={false}
              aria-current={active ? 'page' : undefined}
              onNavigate={(event) => {
                event.preventDefault()
                choose(id)
              }}
            >
              {content}
            </Link>
          )
        })}
      </nav>
      <div className="result-heading">
        <h2 aria-live="polite">
          {query.trim()
            ? t("Search results")
            : category === CategoryId.All
              ? t("All tools")
              : t(label ?? '')}{' '}
          <span>{visible.length}</span>
        </h2>
      </div>
      <div
        ref={list}
        className="tool-results"
        onPointerMove={() => {
          if (selected >= 0) setSelected(-1)
        }}
      >
        {visible.map(({ name, icon: Icon, href, description }, index) => (
          <article
            key={href}
            className={selected === index ? 'highlighted' : ''}
          >
            <Link
              href={'/tools' + href}
              onClick={(event) => {
                if (chooseTool) {
                  event.preventDefault()
                  chooseTool('/tools' + href)
                } else close?.()
              }}
            >
              <span
                className="glyph"
                style={{ backgroundColor: iconColors.get(href) }}
                aria-hidden="true"
              >
                <Icon />
              </span>
              <span>
                {t(name)}
                <small>{t(description)}</small>
              </span>
            </Link>
          </article>
        ))}
        {!visible.length && (
          <div className="empty">
            {t("No matches. Try another search.")}
            <Button
              variant="ghost"
              onClick={() => choose(CategoryId.All)}
            >
              {t("Show all tools")}
            </Button>
          </div>
        )}
      </div>
    </div>
  )
  if (close) return panel
  return (
    <>
      <Header />
      <div className="library">
        <h1 className="sr-only">{t("Tool library")}</h1>
        {panel}
      </div>
    </>
  )
}
