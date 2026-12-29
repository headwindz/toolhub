'use client'

import { useLanguage } from '@/components/language'
import { useMemo, useState } from 'react'
import { ArrowLeftRight } from 'lucide-react'
import { Button } from '@/components/ui/button'
import { Label } from '@/components/ui/label'
import { Textarea } from '@/components/ui/textarea'
import { CopyButton } from '@/components/copy-button'
import { KnowledgeSection } from '@/components/knowledge-section'
import guide from './knowledge.md'
import { convertText } from './conversion'

export default function Base64() {
  const { t } = useLanguage()
  const [input, setInput] = useState('')
  const [decode, setDecode] = useState(false)
  const output = useMemo(() => convertText(input, decode), [input, decode])
  const disabled = !input || output.error
  return (
    <div className="codec mx-auto space-y-4">
      <div>
        <h1 className="text-xl sm:text-2xl font-bold tracking-tight">Base64</h1>
        <p className="text-sm text-muted-foreground">
          {t("Encode and decode text in your browser.")}
        </p>
      </div>
      <div
        role="group"
        aria-label={t("Conversion mode")}
        className="inline-flex gap-1 rounded-xl bg-muted p-1"
      >
        <Button
          className="px-6"
          variant={decode ? 'ghost' : 'default'}
          aria-pressed={!decode}
          onClick={() => setDecode(false)}
        >
          {t("Encode")}
        </Button>
        <Button
          className="px-6"
          variant={decode ? 'default' : 'ghost'}
          aria-pressed={decode}
          onClick={() => setDecode(true)}
        >
          {t("Decode")}
        </Button>
      </div>
      <div className="grid gap-4 md:grid-cols-2">
        <div>
          <Label className="mb-2 h-8" htmlFor="source">
            {decode ? 'Base64' : t("Plain text")}
          </Label>
          <Textarea
            id="source"
            className="min-h-36 md:min-h-56 p-4 font-mono bg-card"
            placeholder={t("Type or paste here…")}
            value={input}
            onChange={(e) => setInput(e.target.value)}
            spellCheck={false}
            aria-invalid={output.error}
            aria-describedby={output.error ? 'conversion-error' : undefined}
          />
        </div>
        <div>
          <div className="mb-2 flex h-8 items-center justify-between">
            <Label htmlFor="result">{decode ? t("Plain text") : 'Base64'}</Label>
            <CopyButton
              variant="ghost"
              showText
              disabled={disabled}
              text={output.value}
            />
          </div>
          <Textarea
            id="result"
            className="min-h-36 md:min-h-56 p-4 font-mono bg-card"
            placeholder={t("Result")}
            readOnly
            value={output.error ? '' : output.value}
          />
        </div>
      </div>
      {output.error && (
        <p
          id="conversion-error"
          role="status"
          className="text-sm text-destructive"
        >
          {t(output.value)}
        </p>
      )}
      <div className="flex justify-between">
        <Button
          variant="outline"
          disabled={disabled}
          onClick={() => {
            setInput(output.value)
            setDecode(!decode)
          }}
        >
          <ArrowLeftRight />
          {t("Swap")}
        </Button>
        <Button
          variant="outline"
          disabled={!input}
          onClick={() => setInput('')}
        >
          {t("Clear")}
        </Button>
      </div>
      <KnowledgeSection markdown={guide} />
    </div>
  )
}
