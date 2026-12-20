# Learn About CORS

Understanding Cross-Origin Resource Sharing and browser security

## What is CORS?

CORS (Cross-Origin Resource Sharing) is a security feature implemented by browsers to control how web pages from one origin can access resources from a different origin. An origin consists of the protocol (http/https), domain, and port number.

## Why Does CORS Exist?

CORS exists to protect users from malicious websites. Without CORS, any website could make requests to your bank's API while you're logged in, potentially stealing your data or performing unauthorized actions. CORS ensures that only trusted origins can access your API.

## Simple vs Preflight Requests

**Simple Requests**

Simple requests don't trigger a preflight. They must use GET, HEAD, or POST methods, only simple headers, and specific Content-Types (application/x-www-form-urlencoded, multipart/form-data, or text/plain).

**Preflight Requests**

Preflight requests are automatically sent before the actual request if you use custom headers, methods like PUT/DELETE/PATCH, or Content-Type: application/json. The browser sends an OPTIONS request first to check if the actual request is allowed.

## Common CORS Headers

- `Access-Control-Allow-Origin` — Specifies which origins can access the resource (e.g., * or https://myapp.com)
- `Access-Control-Allow-Methods` — Lists allowed HTTP methods (GET, POST, PUT, DELETE, etc.)
- `Access-Control-Allow-Headers` — Lists allowed custom headers (Authorization, Content-Type, etc.)
- `Access-Control-Allow-Credentials` — Must be true when sending cookies or authentication
- `Access-Control-Max-Age` — How long the preflight response can be cached (in seconds)

## Common CORS Issues

- **Missing Access-Control-Allow-Origin:** The most common error. Server must explicitly allow your origin.
- **Wildcard with credentials:** Cannot use * for origin when credentials are included. Must specify exact origin.
- **Preflight failure:** OPTIONS request must return proper CORS headers and 2xx status code.
- **Custom headers not allowed:** Server must list custom headers in Access-Control-Allow-Headers.
- **Method not allowed:** Server must include your HTTP method in Access-Control-Allow-Methods.

## Development Tips

- CORS is a browser security feature. Tools like Postman or curl don't enforce CORS.
- Disabling CORS in your browser is not a solution for production applications.
- Use a proxy during development if you can't modify the server CORS settings.
- Always set up proper CORS headers on your server for production.
- Be specific with origins in production rather than using wildcard (*).
