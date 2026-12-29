import { chinese } from '@/constants/chinese'
import { tools } from '@/constants/tools'

// Common tasks and abbreviations that don't appear in tool names.
const aliases: Record<string, string> = {
  '/json-formatter': 'pretty print beautify lint minify validate',
  '/json-viewer': 'explore inspect expand',
  '/image-compressor': 'shrink reduce size smaller photo png jpg jpeg',
  '/svg-preview': 'vector render',
  '/qr-generator': 'create barcode',
  '/qr-parser': 'scan read barcode',
  '/hash-generator': 'digest checksum',
  '/color-picker': 'eyedropper palette colour',
  '/color-contrast': 'accessibility colour',
  '/base64': 'b64 encode decode',
  '/case-converter': 'capitalize uppercase lowercase',
  '/number-base': 'hex decimal',
  '/chmod-generator': 'linux permissions',
  '/url-parser': 'query string',
  '/jwt-decoder': 'analyze tokens',
  '/uuid-generator': 'guid random id identifiers',
  '/ip-lookup': 'geolocation',
  '/user-agent': 'browser',
  '/http-status-code': '404 500',
  '/will-it-cors': 'cross origin issues',
  '/password-generator': 'random secure',
  '/math-quiz': 'arithmetic',
  '/typing-exercise': 'keyboard speed',
  '/country-region-code': 'dialing',
  '/word-count': 'length characters text',
}

export function searchTools(query: string) {
  const words = query
    .toLowerCase()
    .split(/[^a-z0-9\p{Script=Han}]+/u)
    .filter(
      (word) =>
        word &&
        ![
          'a',
          'to',
          'my',
          'the',
          'and',
          'i',
          'want',
          'an',
          'of',
          'make',
          'file',
        ].includes(word)
    )
  return tools.filter((tool) => {
    const text = [
      chinese[tool.name],
      chinese[tool.description],
      tool.name,
      tool.description,
      tool.category,
      tool.href,
      aliases[tool.href],
    ]
      .join(' ')
      .toLowerCase()
    return words.every((word) => text.includes(word))
  })
}
