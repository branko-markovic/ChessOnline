import "./App.css";
import Board from "./components/Board";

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

function App() {
  return (
    <div>
      <h1>ChessOnline</h1>
      <Board position={startPosition} />
    </div>
  );
}

export default App;