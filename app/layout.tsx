'use client'

import { ToolSwitcher } from '@/components/tools-grid'
import { ThemeProvider } from '@/components/theme-provider'
import { Analytics } from '@vercel/analytics/next'
import { usePathname } from 'next/navigation'
import type React from 'react'
import './globals.css'
import './website.css'

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode
}>) {
  const pathname = usePathname()
  const isTool = pathname.startsWith('/tools/')

  return (
    <html lang="en" suppressHydrationWarning>
      <head>
        <title>Toolhub - Free Online Utility Tools</title>
        <meta
          name="description"
          content="Collection of free online utility tools for developers and creators"
        />
        <link rel="icon" href="/icon.svg" type="image/svg+xml" />
        <link rel="apple-touch-icon" href="/icon.svg" />
      </head>
      <body className={`font-sans antialiased`}>
        <ThemeProvider
          attribute="class"
          defaultTheme="dark"
          enableSystem
          storageKey="toolbox-theme"
        >
          <div className="site-shell">
            {isTool && <ToolSwitcher key={pathname} />}
            <main className={isTool ? 'workbench' : undefined}>{children}</main>
          </div>
        </ThemeProvider>
        <Analytics />
      </body>
    </html>
  )
}
