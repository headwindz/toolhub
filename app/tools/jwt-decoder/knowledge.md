# About JSON Web Tokens (JWT)

Learn how JWTs work and their security implications

## What is a JWT?

A JSON Web Token (JWT) is a compact, URL-safe means of representing claims to be transferred between two parties. JWTs are commonly used for authentication and information exchange in web applications.

## JWT Structure

A JWT consists of three parts separated by dots (.):

- **Header:** Contains the token type (JWT) and signing algorithm (e.g., HS256, RS256)
- **Payload:** Contains the claims - statements about the user and additional metadata
- **Signature:** Ensures the token hasn't been tampered with, created using the header, payload, and a secret key

## Standard Claims

- **iss (Issuer):** Who created and signed the token
- **sub (Subject):** The subject of the token (usually user ID)
- **aud (Audience):** Who the token is intended for
- **exp (Expiration):** When the token expires (Unix timestamp)
- **iat (Issued At):** When the token was created (Unix timestamp)
- **nbf (Not Before):** Token is not valid before this time

## Common Use Cases

- **Authentication:** After login, the server issues a JWT that the client includes in subsequent requests
- **Information Exchange:** Securely transmit information between parties with verification of the sender
- **Single Sign-On (SSO):** Share authentication across multiple applications
- **API Authorization:** Grant access to protected resources

## Security Considerations

- JWTs are encoded, not encrypted - don't store sensitive data in the payload
- Always verify the signature on the server side before trusting the token
- Use HTTPS to prevent token interception
- Set appropriate expiration times to limit token lifetime
- Store tokens securely (avoid localStorage for sensitive apps)
- This decoder only decodes tokens - it cannot verify signatures without the secret

## Signing Algorithms

- **HS256:** HMAC with SHA-256 (symmetric key)
- **RS256:** RSA with SHA-256 (asymmetric key pair)
- **ES256:** ECDSA with SHA-256 (asymmetric key pair)
