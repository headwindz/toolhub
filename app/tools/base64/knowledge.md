# Learn about Base64

Understanding Base64 encoding and decoding

## What is Base64?

Base64 is a binary-to-text encoding scheme that represents binary data in an ASCII string format. It uses 64 different ASCII characters (A-Z, a-z, 0-9, +, /) to encode data, making it safe to transmit over text-based protocols like HTTP, email, or JSON.

## How It Works

Base64 encoding converts every 3 bytes (24 bits) of binary data into 4 ASCII characters (6 bits each). If the input length isn't divisible by 3, padding characters (=) are added at the end. This results in the encoded output being approximately 33% larger than the original data.

## Common Use Cases

- **Email Attachments:** MIME encoding uses Base64 to send binary files via email.
- **Data URIs:** Embed images and files directly in HTML, CSS, or JSON (e.g., data:image/png;base64,...).
- **API Tokens:** Encode credentials and tokens for HTTP Basic Authentication.
- **Data Transfer:** Transmit binary data over text-only protocols like XML or JSON.

## Important Notes

Base64 is **not encryption**—it's encoding. Anyone can easily decode Base64 strings, so never use it to hide sensitive information. It's designed for data integrity and compatibility, not security. For secure data transmission, use proper encryption methods like AES or TLS.
