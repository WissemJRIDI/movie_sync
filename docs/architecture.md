# Architecture

## Shape

One Node process serves everything: Express serves the built React client
(`client/dist`) and Socket.io carries all live state. There is no database;
the watchlist is an in-memory array in `server/index.js`.

```mermaid
flowchart LR
  C1[Client] -->|intents| S[Server]
  C2[Client] -->|intents| S
  S -->|broadcasts| C1
  S -->|broadcasts| C2
  S --> EXT[Keyless search endpoint]
  S --> FB[server/richData.js fallback]
```

## Socket events

Client to server:

| Event | Payload | Effect |
|---|---|---|
| `search_movie` | query string | Server searches external endpoint + fallback, replies `search_results` to the requester only |
| `add_movie` | movie object | Validated, appended, broadcast as `movie_added` |
| `remove_movie` | movie id | Removed, broadcast as `movie_removed` |
| `toggle_watched` | movie id | Flipped, broadcast as `movie_updated` |

Server to client:

| Event | Payload | When |
|---|---|---|
| `get_movies` | full list | On connect |
| `search_results` | result array | Reply to `search_movie` |
| `movie_added` / `movie_removed` / `movie_updated` | movie / id / movie | After any mutation, to all clients |

## Design choices

- **Server-authoritative, broadcast-to-all (including sender).** Clients
  never apply optimistic local mutations for list changes, so every screen
  renders the same sequence of states.
- **Keyless search.** No API key to leak, rotate, or pay for; the local
  fallback dataset keeps the demo functional when the endpoint is down.
- **In-memory state.** Deliberate scope cut for a shared living-room list;
  persistence and rooms are the documented next step, not a hidden gap.

## Configuration

| Variable | Default | Meaning |
|---|---|---|
| `PORT` | `3000` | HTTP + Socket.io listen port |
