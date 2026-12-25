# Movie Sync

Real-time shared movie watchlist — search, add, and mark movies watched,
synced instantly across every connected client via Socket.io.
React 19 + Vite frontend, Node/Express backend, one-command Render deploy.

> No API keys needed: search runs server-side (keyless endpoint + local
> fallback dataset in `server/richData.js`). Only env var: `PORT` (optional).

## Features

- **Real-time Synchronization:** Updates are instantly reflected across all connected clients.
- **Movie Search:** Search for movies using a combined local database and external API.
- **Watchlist Management:** Add movies, mark them as watched, and remove them from the list.
- **Rich Data:** Automatically fetches movie details like posters, years, and cast members.

## Tech Stack

- **Frontend:** React 19, Vite, Socket.io-client
- **Backend:** Node.js, Express, Socket.io, Axios
- **Styling:** CSS Variables, Responsive Design

## Prerequisites

- Node.js (^20.19.0 or >=22.12.0, as required by Vite 7)
- npm (Node Package Manager)

## Installation

1. Clone the repository.
2. Install dependencies for both client and server:

   ```bash
   npm run install-all
   ```

   Or manually:

   ```bash
   cd client && npm install
   cd ../server && npm install
   ```

## Usage

### Development

To run the application in development mode, you need to start both the client and server.

1. Start the backend server:

   ```bash
   npm start
   ```

   The server will start on `http://localhost:3000`.

2. In a new terminal, start the frontend client:

   ```bash
   cd client
   npm run dev
   ```

   The client will be available at the URL provided by Vite (usually `http://localhost:5173`).

### Production

To build and serve the application for production:

1. Build the client:

   ```bash
   npm run build
   ```

2. Start the server (which serves the built client):

   ```bash
   npm start
   ```

   Access the application at `http://localhost:3000`.

## Deploy to Render

This repository includes a `render.yaml` file for easy deployment on Render.

1. Create a new **Web Service** on Render.
2. Connect your GitHub repository.
3. Render will automatically detect the `render.yaml` file and configure the service.
4. Click **Create Web Service**.

Alternatively, manually configure:

- **Build Command:** `npm run build:render`
- **Start Command:** `npm start`

## Project Structure

- `client/`: React frontend application.
- `server/`: Node.js backend server.
- `server/richData.js`: Local fallback data for movie searches.

## Tests

```sh
npm test                    # server socket tests (node:test)
cd client && npm run lint   # ESLint
```

See [CONTRIBUTING.md](CONTRIBUTING.md), [SECURITY.md](SECURITY.md), and
[CHANGELOG.md](CHANGELOG.md). Note the watchlist is in-memory and shared
by all connected clients (no accounts); it resets when the server restarts.

## License

ISC — see [LICENSE](LICENSE).
