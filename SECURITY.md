# Security Policy

## Supported versions

Only the latest release of Movie Sync receives security fixes.

## Reporting a vulnerability

Please report security issues privately via GitHub's
[private vulnerability reporting](https://github.com/WissemJRIDI/movie_sync/security/advisories/new)
instead of opening a public issue. Include reproduction steps. You should
receive an acknowledgement within a few days; please allow reasonable time
for a fix before public disclosure.

## Scope notes

Movie Sync is a public demo with no accounts and no stored personal data:
the watchlist lives in server memory, is shared by all connected clients,
and resets on restart. Anyone who can reach the server can add, toggle, or
remove movies. Do not deploy it expecting private lists, and do not put
secrets in it — it needs none (only the optional `PORT` variable).
