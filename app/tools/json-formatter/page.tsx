'use client'

import { useLanguage } from '@/components/language'
import { CopyButton } from '@/components/copy-button'
import { ToolLayout } from '@/components/tool-layout'
import { Button } from '@/components/ui/button'
import { Card } from '@/components/ui/card'
import { Textarea } from '@/components/ui/textarea'
import { FileJson, Minimize2, Sparkles } from 'lucide-react'
import { useState } from 'react'
import { KnowledgeSection } from '@/components/knowledge-section'
import guide from './knowledge.md'

export default function JSONFormatterPage() {
  const { t } = useLanguage()
  const [input, setInput] = useState('')
  const [output, setOutput] = useState('')
  const [error, setError] = useState('')

  const formatJSON = () => {
    try {
      const parsed = JSON.parse(input)
      const formatted = JSON.stringify(parsed, null, 2)
      setOutput(formatted)
      setError('')
    } catch (e) {
      setError('Invalid JSON format')
      setOutput('')
    }
  }

  const minifyJSON = () => {
    try {
      const parsed = JSON.parse(input)
      const minified = JSON.stringify(parsed)
      setOutput(minified)
      setError('')
    } catch (e) {
      setError('Invalid JSON format')
      setOutput('')
    }
  }

  return (
    <ToolLayout
      title="JSON Formatter"
      description="Format, validate, or minify JSON."
      icon={FileJson}
    >
      <div className="grid gap-6 lg:grid-cols-2">
        <Card className="min-w-0 p-3 sm:p-4">
          <label className="text-sm font-semibold" htmlFor="json-input">{t("Input JSON")}</label>
          <div>
            <Textarea
              id="json-input"
              placeholder='{"name": "John", "age": 30}'
              value={input}
              onChange={(e) => setInput(e.target.value)}
              className={`font-mono text-sm tool-editor transition-colors ${
                error
                  ? 'border-destructive focus:border-destructive focus:ring-2 focus:ring-destructive/40'
                  : 'focus:border-primary'
              }`}
            />
            <div className="flex mt-3 gap-2">
              <Button
                onClick={formatJSON}
                size="lg"
                className="flex-1 px-2"
              >
                <Sparkles className="size-4" />
                {t("Format")}
              </Button>
              <Button
                onClick={minifyJSON}
                variant="outline"
                size="lg"
                className="bg-transparent flex-1 px-2"
              >
                <Minimize2 className="size-4" />
                {t("Minify")}
              </Button>
            </div>
            {error && (
              <div className="border rounded-lg bg-destructive/10 border-destructive/50 mt-3 p-3">
                <p className="font-medium text-sm text-destructive">{t(error)}</p>
              </div>
            )}
          </div>
        </Card>

        <Card className="min-w-0 p-3 sm:p-4">
          <div className="flex items-center justify-between">
            <label className="text-sm font-semibold" htmlFor="json-output">{t("Formatted output")}</label>
            {output && <CopyButton text={output} className="shadow-md" />}
          </div>
          <div>
            <Textarea
              id="json-output"
              value={output}
              readOnly
              placeholder={t("Formatted JSON will appear here...")}
              className="font-mono bg-muted/30 text-sm tool-editor"
            />
          </div>
        </Card>
      </div>
      <KnowledgeSection markdown={guide} />
    </ToolLayout>
  )
}
