# Contributing

Thanks for your interest in Movie Sync.

## Development

Prerequisites: Node.js 20+ (see `engines` in the root `package.json`) and npm.

```sh
npm run install-all   # client + server dependencies
npm start             # server on http://localhost:3000 (serves client/dist if built)
cd client && npm run dev   # Vite dev client, usually http://localhost:5173
```

No API keys are needed. The only environment variable is `PORT`
(optional, default 3000) — see `.env.example`.

## Tests

```sh
npm test              # server socket tests (node:test, ephemeral port)
cd client && npm run build && npm run lint
```

Please add a test case for any behaviour change to the socket protocol
(`get_movies`, `search_movie`/`search_results`, `add_movie`/`movie_added`,
`remove_movie`/`movie_removed`, `toggle_watched`/`movie_updated`), and keep
the README and `CHANGELOG.md` in sync with user-visible changes.

Note: the watchlist is in-memory and shared by every connected client —
that is the demo's design, not a bug. There are no accounts.

## Pull requests

- One focused change per PR; describe what you tested.
- CI (client build + lint, server tests) must pass.
