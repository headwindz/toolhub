# Learn About HTTP Status Codes

Understanding HTTP response status codes and their meanings

## What are HTTP Status Codes?

HTTP status codes are three-digit numbers returned by a server in response to a client's request. They indicate whether the request was successful, failed, or requires further action. These codes are grouped into five categories based on their first digit.

## Status Code Categories

**1xx - Informational**

Indicates that the request was received and the process is continuing. These are interim responses.

**2xx - Success**

The action was successfully received, understood, and accepted by the server.

**3xx - Redirection**

Further action needs to be taken to complete the request, usually involving redirection.

**4xx - Client Error**

The request contains bad syntax or cannot be fulfilled by the server. The error is on the client side.

**5xx - Server Error**

The server failed to fulfill a valid request. The error is on the server side.

## Most Common Status Codes

- `200` OK - The request succeeded
- `201` Created - A new resource was created
- `301` Moved Permanently - URL changed permanently
- `302` Found - Temporary redirect
- `400` Bad Request - Invalid request syntax
- `401` Unauthorized - Authentication required
- `403` Forbidden - Insufficient permissions
- `404` Not Found - Resource doesn't exist
- `500` Internal Server Error - Server-side error
- `503` Service Unavailable - Server overloaded or down

## When to Use Different Status Codes

**RESTful APIs:** Use appropriate status codes to communicate the result of operations:

- Use 201 when creating resources, include Location header
- Use 204 for successful DELETE operations
- Use 422 for validation errors instead of 400
- Use 429 with Retry-After header for rate limiting
- Use 503 during maintenance with Retry-After header
