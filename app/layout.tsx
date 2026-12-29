'use client'

import { LanguageProvider } from '@/components/language'
import { Desktop } from '@/components/desktop'
import { BackToTop } from '@/components/back-to-top'
import { ToolSwitcher } from '@/components/tools-grid'
import { ThemeProvider } from '@/components/theme-provider'
import { Analytics } from '@vercel/analytics/next'
import { usePathname } from 'next/navigation'
import { Fragment, useEffect } from 'react'
import type React from 'react'
import './globals.css'
import './website.css'

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode
}>) {
  useEffect(() => {
    if (
      process.env.NEXT_PUBLIC_DESKTOP !== '1' &&
      process.env.NODE_ENV === 'production' &&
      'serviceWorker' in navigator
    ) {
      navigator.serviceWorker.register('/sw.js').catch((error) => {
        console.error('Could not register offline support', error)
      })
    }
  }, [])

  const Shell = process.env.NEXT_PUBLIC_DESKTOP === '1' ? Desktop : Fragment
  const pathname = usePathname()
  const isTool = pathname.startsWith('/tools/')

  return (
    <html lang="en" data-palette="purple" suppressHydrationWarning>
      <head>
        <script
          dangerouslySetInnerHTML={{
            __html: `try {
              const palette = localStorage.getItem('toolhub-palette')
              if (palette) document.documentElement.dataset.palette = palette
            } catch {}`,
          }}
        />
        <title>Toolhub - Free Online Utility Tools</title>
        <meta
          name="description"
          content="Collection of free online utility tools for developers and creators"
        />
        <link rel="icon" href="/favicon.svg" sizes="any" type="image/svg+xml" />
        <link rel="apple-touch-icon" href="/icon-180.png" />
      </head>
      <body className={`font-sans antialiased`}>
        <ThemeProvider
          attribute="class"
          defaultTheme="light"
          enableSystem
          storageKey="toolbox-theme"
        >
          <div className="site-shell">
            <LanguageProvider>
              <Shell>
                {isTool && <ToolSwitcher key={pathname} />}
                <main className={isTool ? 'workbench' : undefined}>{children}</main>
                <BackToTop />
              </Shell>
            </LanguageProvider>
          </div>
        </ThemeProvider>
        {process.env.NEXT_PUBLIC_DESKTOP !== '1' && <Analytics />}
      </body>
    </html>
  )
}
