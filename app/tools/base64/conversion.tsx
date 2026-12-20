export function convertText(input: string, decode: boolean) {
  if (!decode) {
    const bytes = new TextEncoder().encode(input)
    let binary = ''
    for (const byte of bytes) binary += String.fromCharCode(byte)
    return { value: btoa(binary), error: false }
  }
  try {
    const bytes = Uint8Array.from(atob(input), (char) => char.charCodeAt(0))
    return {
      value: new TextDecoder('utf-8', { fatal: true, ignoreBOM: true }).decode(
        bytes
      ),
      error: false,
    }
  } catch {
    return { value: 'Enter valid Base64 for UTF-8 text.', error: true }
  }
}
