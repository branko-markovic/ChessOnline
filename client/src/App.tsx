import "./App.css";
import Board from "./components/Board";
import PlayerInfo from "./components/PlayerInfo";
import { useState } from "react";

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

function toIndices(square: string) {
  const col = "abcdefgh".indexOf(square[0]);
  const rank = Number(square[1]) - 1;
  return { row: 7 - rank, col: col };
}
function App() {
  const [position, setPosition] = useState(startPosition);
  const [turn, setTurn] = useState("white"); 
  
  function handleMove(from: string, to: string) {
    const fromIdx = toIndices(from);
    const toIdx = toIndices(to);

    const board = position.map((row) => row.split(""));
    board[toIdx.row][toIdx.col] = board[fromIdx.row][fromIdx.col];
    board[fromIdx.row][fromIdx.col] = ".";

    setPosition(board.map((row) => row.join("")));
  }

  function switchTurn() {                              
    setTurn(turn === "white" ? "black" : "white");
  }

  return (
    <div>
      <h1>ChessOnline</h1>
      <PlayerInfo name="Marko" color="black" />
      <Board position={position} onMove={handleMove} />
      <PlayerInfo name="Branko" color="white" />
      <p>Turn to play: {turn}</p>
      <button onClick={switchTurn}>Switch turn</button>
    </div>
  );
}

export default App;
