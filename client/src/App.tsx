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

function App() {
  const [turn, setTurn] = useState("white");          

  function switchTurn() {                              
    setTurn(turn === "white" ? "black" : "white");
  }

  return (
    <div>
      <h1>ChessOnline</h1>
      <PlayerInfo name="Marko" color="black" />
      <Board position={startPosition} />
      <PlayerInfo name="Branko" color="white" />
      <p>Turn to play: {turn}</p>
      <button onClick={switchTurn}>Switch turn</button>
    </div>
  );
}

export default App;
