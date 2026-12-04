import Square from "./Square";

const files = [0, 1, 2, 3, 4, 5, 6, 7];
const ranks = [7, 6, 5, 4, 3, 2, 1, 0];

type BoardProps = {
  position: string[];
};

function Board({ position }: BoardProps) {
  return (
    <div>
      {ranks.map((rank) => (
        <div className="row" key={rank}>
          {files.map((file) => (
            <Square
              key={file}
              isDark={(file + rank) % 2 === 0}
              piece={position[7 - rank][file]}
            />
          ))}
        </div>
      ))}
    </div>
  );
}

export default Board;