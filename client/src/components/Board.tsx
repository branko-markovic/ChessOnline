import Square from "./Square";
import { useState } from "react";

const files = [0, 1, 2, 3, 4, 5, 6, 7];
const ranks = [7, 6, 5, 4, 3, 2, 1, 0];
const fileCoordinate = ["a", "b", "c", "d", "e", "f", "g", "h"];

type BoardProps = {
  position: string[];
  onMove: (from: string, to: string) => void;
};

function Board({ position, onMove }: BoardProps) {
  const [selected, setSelected] = useState<string | null>(null);
  function handleSquareClick(squareName: string) {
    if (selected === null) {
      setSelected(squareName);
    } else {
      onMove(selected, squareName);
      setSelected(null);
    }
  }
  return (
    <div className="board">
      {ranks.map((rank) => (
          <div className="row" key={rank}>
          <div className="number">{rank+1}</div>
          {files.map((file) => {
            const squareName = fileCoordinate[file] + (rank + 1);
            return (
              <Square
                key={file}
                isDark={(file + rank) % 2 === 0}
                piece={position[7 - rank][file]}
                isSelected={selected === squareName}
                onClick={() => handleSquareClick(squareName)}
              />
            );
          })}
        </div>
      ))}

      <div className="row">
        <div className="number"></div>
        {fileCoordinate.map((letter) => (
          <div key={letter} className="file-label">
            {letter}
          </div>
        ))}
      </div>
    </div>
  );
}

export default Board;