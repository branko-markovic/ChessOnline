import "./App.css";
import Board from "./components/Board";
import PlayerInfo from "./components/PlayerInfo";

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
      <PlayerInfo name= "Marko" color="black"/>
      <Board position={startPosition} />
      <PlayerInfo name= "Branko" color="white"/>
      <p>Turn to play: {turn}</p>
    </div>

  );
}

export default App;