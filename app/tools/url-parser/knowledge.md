# Understanding URLs and URL Components

Learn about URL structure and how to work with web addresses

## What is a URL?

A URL (Uniform Resource Locator) is the address of a resource on the web. It tells your browser where to find a webpage, image, or any other resource online. URLs follow a specific structure that helps identify and locate resources.

## URL Components

`https://user:pass@example.com:8080/path/to/page?param=value#section`

**Protocol:** `https://` - How to communicate (http, https, ftp, etc.)

**Authentication:** `user:pass@` - Username and password (optional)

**Host:** `example.com` - The domain name or IP address

**Port:** `:8080` - The port number (optional, defaults vary by protocol)

**Path:** `/path/to/page` - The specific resource location

**Query:** `?param=value` - Parameters sent to the server

**Fragment:** `#section` - Anchor link within the page

## Common Protocols

- **http://** - Hypertext Transfer Protocol (unsecured)
- **https://** - HTTP Secure (encrypted with SSL/TLS)
- **ftp://** - File Transfer Protocol
- **mailto:** - Email addresses
- **file://** - Local files

## Default Ports

| Protocol | Port |
| --- | --- |
| HTTP | 80 |
| HTTPS | 443 |
| FTP | 21 |
| SSH | 22 |

## Query Parameters

Query parameters (or query strings) are used to send additional data to the server.

- Start with a question mark `?`
- Format: `key=value`
- Multiple parameters separated by `&`
- Example: `?search=javascript&page=2&sort=date`

## URL Encoding

Special characters in URLs must be encoded to ensure proper transmission:

| Character | Encoding |
| --- | --- |
| Space | `%20` |
| `&` | `%26` |
| `=` | `%3D` |
| `?` | `%3F` |

## Best Practices

- Always use HTTPS for secure communication
- Keep URLs readable and descriptive
- Avoid exposing sensitive information in URLs
- Use proper URL encoding for special characters
- Be consistent with trailing slashes
- Use hyphens instead of underscores in URLs

## Common Use Cases

- **Web Development:** Building and testing API endpoints
- **SEO:** Analyzing and optimizing URL structures
- **Debugging:** Understanding request parameters and paths
- **Integration:** Constructing URLs for external services
- **Analytics:** Parsing URLs from web traffic logs
