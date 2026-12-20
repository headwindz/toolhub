# Learn about UUIDs

What they are and when to use them

## Format

UUIDs are 128-bit identifiers, commonly shown as 36 characters with hyphens (8-4-4-4-12), e.g. `123e4567-e89b-12d3-a456-426614174000` .

## Versions

- **v1:** time-based + MAC address (can leak host info).
- **v2:** DCE Security (rare, embeds POSIX UID/GID; mostly legacy).
- **v3:** data-based using MD5 hash (deterministic).
- **v4:** random-based (most common, good default).
- **v5:** data-based using SHA-1 hash (deterministic, preferred over v3).
- **v6:** reordered time-based for better sorting (draft/spec evolution).
- **v7:** Unix-time plus randomness; great for ordered storage.
- **v8:** custom format for app-specific structured randomness.

## Best practices

- Use v4 for general randomness; v7 for write-heavy ordered storage.
- Avoid v1 if you need to hide host/time details.
- Do not treat UUIDs as secrets; they are unique, not random tokens.
