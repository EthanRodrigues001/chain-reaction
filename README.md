# Chain Reaction

A realtime multiplayer version of the Chain Reaction board game, with rooms and ELO ratings.

Status: work in progress. The client is scaffolded. The server is not built yet.

## Structure

- `client/` - React app (Vite)
- `server/` - Node server (Express, Socket.IO, SQLite)
- `reference/` - local clone of the original single-player game, for reading only

## Run the client

```
cd client
npm install
npm run dev
```

## Planned

- Rooms: create and join, two players per room
- Server decides moves and winners
- ELO rating saved in SQLite
