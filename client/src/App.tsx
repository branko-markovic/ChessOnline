import "./App.css";

const files = [0, 1, 2, 3, 4, 5, 6, 7];
const ranks = [7, 6, 5, 4, 3, 2, 1, 0];
const startPosition = [
  "rnbqkbnr", // rank 8
  "pppppppp", // rank 7
  "........",
  "........",
  "........",
  "........",
  "PPPPPPPP", // rank 2
  "RNBQKBNR", // rank 1
];

const pieceSymbols: Record<string, string> = {
  K: "♔", Q: "♕", R: "♖", B: "♗", N: "♘", P: "♙",
  k: "♚", q: "♛", r: "♜", b: "♝", n: "♞", p: "♟",
};

function App() {
  return (
    <div>
      <h1>ChessOnline</h1>
      <div className="collumn">
        {ranks.map((rank)=>(
          <div className="row" key = {rank}>
            {files.map((file) => {
              const letter = startPosition[7 - rank][file];
              return (
                <div
                  key={file}
                  className={(file + rank) % 2 === 0 ? "square dark" : "square light"}
                >
                  {pieceSymbols[letter]}
                </div>
              );
            })}
          </div>
        ))}
      </div>
    </div>
  );
}

export default App;