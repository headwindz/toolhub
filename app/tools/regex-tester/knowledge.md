# Regular Expression Quick Reference

Essential regex patterns and syntax for testing and debugging

## Common Patterns

- **Email:** `\b[A-Za-z0-9._%+-]+@[A-Za-z0-9.-]+\.[A-Z|a-z]{2,}\b`
- **URL:** `https?:\/\/(www\.)?[-a-zA-Z0-9@:%._\+~#=]{1,256}\.[a-zA-Z0-9()]{1,6}\b`
- **Phone (US):** `\(?\d{3}\)?[-.\s]?\d{3}[-.\s]?\d{4}`
- **Date (YYYY-MM-DD):** `\d{4}-\d{2}-\d{2}`
- **IP Address:** `\b\d{1,3}\.\d{1,3}\.\d{1,3}\.\d{1,3}\b`
- **Hex Color:** `#?([a-fA-F0-9]{6}|[a-fA-F0-9]{3})`

## Character Classes

- `.` - Any character except newline
- `\d` - Digit (0-9)
- `\w` - Word character (a-z, A-Z, 0-9, _)
- `\s` - Whitespace (space, tab, newline)
- `\D`, `\W`, `\S` - Negated versions
- `[abc]` - Any of a, b, or c
- `[^abc]` - Not a, b, or c
- `[a-z]` - Character range

## Quantifiers

- `*` - 0 or more times
- `+` - 1 or more times
- `?` - 0 or 1 time (optional)
- `{n}` - Exactly n times
- `{n,}` - n or more times
- `{n,m}` - Between n and m times
- Add `?` after quantifier for non-greedy matching

## Anchors & Boundaries

- `^` - Start of string/line
- `$` - End of string/line
- `\b` - Word boundary
- `\B` - Not a word boundary

## Groups & Lookaround

- `(abc)` - Capturing group
- `(?:abc)` - Non-capturing group
- `(?=abc)` - Positive lookahead
- `(?!abc)` - Negative lookahead
- `(?<=abc)` - Positive lookbehind
- `(?<!abc)` - Negative lookbehind
- `|` - Alternation (OR)

## Tips

- Escape special characters with backslash: `\.`, `\*`, `\?`
- Use the global flag (g) to find all matches, not just the first
- Test with edge cases: empty strings, special characters, unicode
- Use raw strings or double backslashes in programming languages
- Consider performance: avoid nested quantifiers and excessive backtracking
- Use online regex debuggers to visualize complex patterns
