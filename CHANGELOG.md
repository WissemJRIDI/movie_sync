# Changelog

All notable changes to Movie Sync are documented here.
Format follows [Keep a Changelog](https://keepachangelog.com/en/1.1.0/);
versioning follows [Semantic Versioning](https://semver.org/).

## [Unreleased]

### Added
- Server test suite (`server/test/`, `node:test`) covering the socket
  handshake and add/toggle/remove/search-local flows, plus GitHub Actions
  CI (client build + lint, server tests).
- `GET /healthz` endpoint.
- CONTRIBUTING.md, SECURITY.md.

### Fixed
- Static client files are now resolved relative to the server file, not
  the process working directory, so `node server/index.js` works from the
  repository root too.
- Browser tab title is now "Movie Sync" instead of the Vite template
  default.

### Changed
- Socket input validation: search queries and added movies are
  type/length-checked and whitelisted to known fields; the shared list is
  capped. Previously any client could broadcast arbitrary payloads.

## [1.0.0]

Initial release: realtime shared watchlist (React 19 + Vite, Express +
Socket.io), local rich-data fallback plus keyless external search, Render
deploy via `render.yaml`.
