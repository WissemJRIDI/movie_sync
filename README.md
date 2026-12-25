# Movie Sync

**One shared movie watchlist, synced live across every connected screen — no accounts, no API keys.**

[![CI](https://github.com/WissemJRIDI/movie_sync/actions/workflows/ci.yml/badge.svg)](https://github.com/WissemJRIDI/movie_sync/actions/workflows/ci.yml)
![Node](https://img.shields.io/badge/node-%5E20.19%20%7C%7C%20%3E%3D22.12-brightgreen)
![License](https://img.shields.io/badge/license-ISC-blue)

[Quick start](#quick-start) · [How it works](#how-it-works) · [Limitations](#limitations) · [Changelog](CHANGELOG.md) · [Report a bug](https://github.com/WissemJRIDI/movie_sync/issues/new/choose)

![Two connected clients showing the same watchlist updating in real time](docs/assets/demo.gif)

*Real screen capture (not an illustration): two separate browser clients
side by side against a locally running server. Client A searches the local
fallback dataset and adds Inception; it appears on Client B instantly, B
marks it watched, and the green check syncs back to A. Burned-in captions
narrate each step; capture notes in [docs/demo.md](docs/demo.md).*

## Highlights

- **Real-time sync** — add, remove, and mark watched; every client updates via Socket.io broadcast.
- **Search without keys** — server-side search against a keyless endpoint, with a local fallback dataset (`server/richData.js`) so search still works offline.
- **Rich results** — posters, year, and cast where the source provides them.
- **Zero-config deploy** — one Render blueprint (`render.yaml`); the server serves the built client.
- **Tested socket layer** — handshake, add/remove/toggle, and input-hardening covered by `node:test`.

## Quick start

Requires Node `^20.19.0 || >=22.12.0`.

```bash
git clone https://github.com/WissemJRIDI/movie_sync.git
cd movie_sync
npm run install-all
npm run build
npm start          # http://localhost:3000
```

Open the URL in two browser windows: add a movie in one, watch it land in the other.

Development mode (hot reload): `npm start` in one terminal, `cd client && npm run dev` in another (Vite on http://localhost:5173).

## How it works

```mermaid
flowchart LR
  A[React client] -- search_movie --> S[Express + Socket.io server]
  B[React client] -- add / remove / toggle --> S
  S -- broadcast movie_added / removed / updated --> A
  S -- broadcast --> B
  S --> K[Keyless search endpoint]
  S --> F[Local fallback dataset]
  S --> M[(In-memory watchlist)]
```

The server owns the single shared list. Clients emit intents (`search_movie`, `add_movie`, `remove_movie`, `toggle_watched`); the server validates, mutates, and broadcasts the result to everyone, including the sender — so all screens converge on the same state. Full event reference: [docs/architecture.md](docs/architecture.md).

## Deploy

Render: create a Web Service from this repo — `render.yaml` is detected automatically (build `npm run build:render`, start `npm start`). Any Node host works the same way; the only environment variable is `PORT` (optional, default 3000).

## Limitations

Honest list, by design or by scope:

- **In-memory, single shared list.** No accounts, no rooms, no persistence — the watchlist resets when the server restarts, and everyone connected sees the same list.
- **Search quality depends on the keyless endpoint.** If it is unreachable, results come from the small local fallback dataset only.
- **Single instance.** Socket.io state is process-local; horizontal scaling would need a shared adapter and a real store.
- **No auth.** Anyone who can reach the server can edit the list. Fine for a living room, not for the open internet without a gate in front.

## Status

| Capability | State |
|---|---|
| Real-time add / remove / mark watched | Supported |
| Search (keyless + local fallback) | Supported |
| Render one-command deploy | Supported |
| Persistence / accounts / rooms | Planned |
| Captioned demo video | Supported (real capture; SFX not included) |

## Tests

```bash
npm test                    # server socket tests (node:test)
cd client && npm run lint   # ESLint
cd client && npm run build  # production build
```

## Contributing

Issues and PRs welcome — see [CONTRIBUTING.md](CONTRIBUTING.md). Security reports: [SECURITY.md](SECURITY.md).

## License

ISC — see [LICENSE](LICENSE).
