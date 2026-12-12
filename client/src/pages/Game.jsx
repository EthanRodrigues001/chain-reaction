import { useState } from "react";
import Board from "../components/Board.jsx";
import { newRoom, startGame, move } from "../functions.js";

const localRoom = () =>
  startGame(newRoom("LOCAL", [
    { name: "Red" },
    { name: "Green" },
  ]));

export default function Game() {
  const [room, setRoom] = useState(localRoom);

  const status =
    room.winner !== null
      ? `${room.players[room.winner].name} wins`
      : `${room.players[room.turn].name}'s turn`;

  return (
    <div style={{ background: "#0A0A0A", color: "#eee", minHeight: "100vh", display: "grid", placeItems: "center", alignContent: "center", gap: 12 }}>
      {/* <div>{status}</div> */}
      <Board
        board={room.board}
        player={room.turn}
        onCellClick={(cell) => setRoom((r) => move(r, cell))}
      />
      {room.winner !== null && <button onClick={() => setRoom(localRoom())}>Play again</button>}
    </div>
  );
}
