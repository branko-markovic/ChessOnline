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
const turn = "white";
function App() {
  return (
    <div>
      <h1>ChessOnline</h1>
      <Board position={startPosition} />
      <p>Turn to play: {turn}</p>
    </div>

  );
}

export default App;