const COLORS = ["#B22222", "#228B22", "#1E6FD9", "#E08A00", "#8A2BE2", "#00A5A5"];

export default function Board({ board, player, onCellClick }) {
  return (
    <div style={{ display: "grid", gridTemplateColumns: "repeat(5, 80px)" }}>
      {board.map((cell, i) => (
        <div
          key={i}
          onClick={() => onCellClick(i)}
          style={{
            width: 80,
            height: 80,
            border: `1px solid ${COLORS[player]}`,
            display: "flex",
            flexWrap: "wrap",
            alignItems: "center",
            justifyContent: "center",
            gap: 4,
            cursor: "pointer",
          }}
        >
          {Array.from({ length: cell.count }, (_, k) => (
            <span
              key={k}
              style={{ width: 20, height: 20, borderRadius: "50%", background: COLORS[cell.owner] }}
            />
          ))}
        </div>
      ))}
    </div>
  );
}
