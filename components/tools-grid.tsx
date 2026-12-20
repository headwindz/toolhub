'use client'

import { useEffect, useLayoutEffect, useRef, useState } from 'react'
import Link from 'next/link'
import { useRouter } from 'next/navigation'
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
        aria-label="Switch tools"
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

function Launcher({
  activeCategory,
  close,
}: {
  activeCategory: CategoryId
  close?: () => void
}) {
  const router = useRouter()
  const [query, setQuery] = useState('')
  const [dialogCategory, setDialogCategory] = useState(CategoryId.All)
  const category = close ? dialogCategory : activeCategory
  const [selected, setSelected] = useState(-1)
  const nav = useRef<HTMLElement>(null)
  const input = useRef<HTMLInputElement>(null)
  const list = useRef<HTMLDivElement>(null)
  const label = sections.find((c) => c.id === category)?.name
  const visible = searchTools(query).filter(
    (tool) =>
      query.trim() || category === CategoryId.All || tool.category === category
  )
  useShortcut(() => input.current?.select())
  useEffect(() => {
    function switchCategory(event: KeyboardEvent) {
      if (
        event.defaultPrevented ||
        event.isComposing ||
        event.ctrlKey ||
        event.metaKey ||
        event.shiftKey
      )
        return
      const editing =
        event.target instanceof HTMLElement &&
        event.target.closest('input,textarea,select,[contenteditable]')
      if (editing && !event.altKey) return
      const match = /^Digit([1-8])$/.exec(event.code)
      if (!match) return
      const item = nav.current?.children[Number(match[1]) - 1]
      if (item instanceof HTMLElement) {
        event.preventDefault()
        item.click()
      }
    }
    window.addEventListener('keydown', switchCategory)
    return () => window.removeEventListener('keydown', switchCategory)
  }, [])
  useEffect(() => {
    if (close) input.current?.focus()
  }, [])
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
  function choose(id: CategoryId) {
    if (close) setDialogCategory(id)
    setQuery('')
  }
  const panel = (
    <div className="launcher">
      <span className="sr-only" id="launcher-instructions">
        Press Alt and a number from 1 to 8 to switch categories. Use the up and
        down arrows to select a tool. Press Enter to open it.
      </span>
      <span className="sr-only" role="status">
        {visible[selected]?.name}
      </span>
      <div className="finder">
        <Search aria-hidden />
        <Input
          ref={input}
          aria-label="Search tools"
          placeholder="Search tools or tasks…"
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
            aria-label="Clear search"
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
            aria-label="Close launcher"
            onClick={close}
          >
            <X />
          </Button>
        )}
      </div>
      <nav ref={nav} aria-label="Categories">
        {sections.map(({ id, name, icon }, index) => {
          const shortcut = {
            title: name + ' · Alt+' + (index + 1),
            'aria-keyshortcuts': 'Alt+' + (index + 1),
          }
          const Icon = id === CategoryId.All ? LayoutGrid : icon
          const content = (
            <>
              <Icon aria-hidden />
              <span aria-hidden="true" className="number-key">
                {index + 1}
              </span>
              {id === CategoryId.All ? 'All tools' : name}
            </>
          )
          const active = id === (query.trim() ? CategoryId.All : category)
          return close ? (
            <button
              {...shortcut}
              key={id}
              aria-pressed={active}
              onClick={() => choose(id)}
            >
              {content}
            </button>
          ) : (
            <Link
              {...shortcut}
              key={id}
              href={id === CategoryId.All ? '/' : '/category/' + id}
              scroll={false}
              aria-current={active ? 'page' : undefined}
              onNavigate={() => {
                if (id === activeCategory) choose(id)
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
            ? 'Search results'
            : category === CategoryId.All
              ? 'All tools'
              : label}{' '}
          <span>{visible.length}</span>
        </h2>
        <span className="shortcut-tip">Alt + 1–8</span>
      </div>
      <div ref={list} className="tool-results">
        {visible.map(({ name, icon: Icon, href, description }, index) => (
          <article
            key={href}
            className={selected === index ? 'highlighted' : ''}
          >
            <Link href={'/tools' + href} onClick={close}>
              <span
                className="glyph"
                style={{ backgroundColor: iconColors.get(href) }}
                aria-hidden="true"
              >
                <Icon />
              </span>
              <span>
                {name}
                <small>{description}</small>
              </span>
            </Link>
          </article>
        ))}
        {!visible.length && (
          <div className="empty">
            No matches. Try another search.
            <Button
              variant="ghost"
              onClick={() => {
                if (!close && activeCategory !== CategoryId.All)
                  router.push('/')
                else choose(CategoryId.All)
              }}
            >
              Show all tools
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
        <h1 className="sr-only">Tool library</h1>
        {panel}
      </div>
    </>
  )
}
