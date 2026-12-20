'use client'

import { CommonCollapsible } from '@/components/common-collapsible'
import { Card } from '@/components/ui/card'
import { memo } from 'react'
import Markdown, { type Components } from 'react-markdown'
import remarkGfm from 'remark-gfm'

const components: Components = {
  h2: ({ children }) => <h3>{children}</h3>,
  h3: ({ children }) => <h4>{children}</h4>,
  code({ className, children }) {
    if (className !== 'language-json' || typeof children !== 'string') {
      return <code className={className}>{children}</code>
    }
    return (
      <code>
        {children
          .split(/("(?:\\.|[^"\\])*"|\d+|true|false|null)/g)
          .map((token, index, parts) => {
            if (index % 2 === 0) return token

            let color = 'font-semibold text-indigo-700 dark:text-indigo-200'
            if (token.startsWith('"')) {
              color = parts[index + 1].trimStart().startsWith(':')
                ? 'font-semibold text-primary'
                : 'text-emerald-800 dark:text-emerald-200'
            }
            return (
              <span key={index} className={color}>
                {token}
              </span>
            )
          })}
      </code>
    )
  },
}

export const KnowledgeSection = memo(function KnowledgeSection({
  markdown,
}: {
  markdown: string
}) {
  const [heading, , description, ...body] = markdown.trim().split(/\r?\n/)
  const title = heading.replace(/^# +/, '')

  return (
    <Card className="tool-guide overflow-hidden">
      <CommonCollapsible defaultOpen title={title} description={description}>
        <div className="tool-guide-content text-sm p-4 sm:p-6">
          <Markdown remarkPlugins={[remarkGfm]} components={components}>
            {body.join('\n')}
          </Markdown>
        </div>
      </CommonCollapsible>
    </Card>
  )
})
