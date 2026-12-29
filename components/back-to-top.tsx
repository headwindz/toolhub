'use client'

import { useLanguage } from '@/components/language'
import { ArrowUp } from 'lucide-react'
import { usePathname } from 'next/navigation'
import { useEffect, useState } from 'react'
import { Button } from '@/components/ui/button'

export function BackToTop() {
  const { t } = useLanguage()
  const pathname = usePathname()
  const [visible, setVisible] = useState(false)

  useEffect(() => {
    const list = document.querySelector<HTMLElement>('.library .tool-results')
    function update() {
      setVisible(window.scrollY > 240 || (list?.scrollTop ?? 0) > 160)
    }
    update()
    window.addEventListener('scroll', update, { passive: true })
    list?.addEventListener('scroll', update, { passive: true })
    return () => {
      window.removeEventListener('scroll', update)
      list?.removeEventListener('scroll', update)
    }
  }, [pathname])

  if (!visible) return null

  function goToTop() {
    const options: ScrollToOptions = {
      top: 0,
      behavior: window.matchMedia('(prefers-reduced-motion: reduce)').matches
        ? 'auto'
        : 'smooth',
    }
    document.querySelector('.library .tool-results')?.scrollTo(options)
    window.scrollTo(options)
    document.querySelector<HTMLElement>('.site-header a')?.focus({ preventScroll: true })
  }

  return (
    <Button
      type="button"
      size="icon"
      className="back-to-top"
      aria-label={t("Back to top")}
      title={t("Back to top")}
      onClick={goToTop}
    >
      <ArrowUp aria-hidden />
    </Button>
  )
}
