# Security and privacy — v1

- The MCP endpoint is currently public and unauthenticated.
- The tools are stateless and read-only; they do not write to a database.
- Do not send sensitive personal data to HUGO.
- Style DNA is generated as a response and is not saved by HUGO.
- Never add user-specific profile storage to this public endpoint without authentication and per-user access isolation.
- CORS is not authentication. A public endpoint should contain only non-sensitive, non-destructive capabilities.
