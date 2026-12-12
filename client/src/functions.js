export function neighbours(i) {
  const row = Math.floor(i / 5);
  const col = i % 5;
  const list = [];

  if (row > 0) list.push(i - 5);
  if (row < 4) list.push(i + 5);
  if (col > 0) list.push(i - 1);
  if (col < 4) list.push(i + 1);

  return list;
}

export function newBoard() {
  const board = [];
  for (let i = 0; i < 25; i++) {
    board.push({ owner: null, count: 0 });
  }
  return board;
}

export function newRoom(id, players) {
  return {
    id,
    players,
    started: false,
    board: newBoard(),
    turn: 0,
    out: [],
    winner: null,
  };
}

function ownsAny(board, player) {
  for (let i = 0; i < board.length; i++) {
    if (board[i].owner === player) return true;
  }
  return false;
}

export function getMoves(board, player) {
  const moves = [];
  for (let i = 0; i < board.length; i++) {
    if (board[i].owner === null || board[i].owner === player) moves.push(i);
  }
  return moves;
}

export function addAtom(board, cell, player) {
  const b = [];
  for (let i = 0; i < board.length; i++) {
    b.push({ owner: board[i].owner, count: board[i].count });
  }

  let exploded = false;
  let steps = 0;

  function add(i) {
    steps++;
    if (steps > 500) return;

    b[i].owner = player;
    b[i].count++;

    if (b[i].count >= neighbours(i).length) {
      b[i].owner = null;
      b[i].count = 0;
      exploded = true;

      const around = neighbours(i);
      for (let k = 0; k < around.length; k++) {
        add(around[k]);
      }
    }
  }

  add(cell);
  return { board: b, exploded };
}

function checkWinner(room) {
  const alive = [];
  for (let p = 0; p < room.players.length; p++) {
    if (!room.out.includes(p)) alive.push(p);
  }
  if (alive.length === 1) return { ...room, winner: alive[0] };
  return room;
}

export function gameOver(room, exploded) {
  if (!exploded) return room;

  const out = [...room.out];
  for (let p = 0; p < room.players.length; p++) {
    if (!out.includes(p) && !ownsAny(room.board, p)) out.push(p);
  }
  return checkWinner({ ...room, out });
}

function nextTurn(room) {
  const n = room.players.length;
  let t = room.turn;
  for (let k = 0; k < n; k++) {
    t = (t + 1) % n;
    if (!room.out.includes(t)) return t;
  }
  return room.turn;
}

export function move(room, cell) {
  if (room.winner !== null) return room;
  if (!room.started) return room;

  const legal = getMoves(room.board, room.turn);
  if (!legal.includes(cell)) return room;

  const result = addAtom(room.board, cell, room.turn);
  const next = gameOver({ ...room, board: result.board }, result.exploded);

  if (next.winner !== null) return next;
  return { ...next, turn: nextTurn(next) };
}

export function joinRoom(room, player) {
  if (room.started) return room;
  return { ...room, players: [...room.players, player] };
}

export function forfeit(room, player) {
  if (room.winner !== null) return room;
  if (room.out.includes(player)) return room;

  const next = checkWinner({ ...room, out: [...room.out, player] });
  if (next.winner !== null) return next;
  if (room.turn === player) return { ...next, turn: nextTurn(next) };
  return next;
}

export function startGame(room) {
  if (room.started) return room;
  if (room.players.length < 2) return room;
  return { ...room, started: true };
}
