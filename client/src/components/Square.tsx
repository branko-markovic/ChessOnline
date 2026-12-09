const pieceSymbols: Record<string, string> = {
  K: "♔", Q: "♕", R: "♖", B: "♗", N: "♘", P: "♙",
  k: "♚", q: "♛", r: "♜", b: "♝", n: "♞", p: "♟",
};

type SquareProps = {
  isDark: boolean;
  piece: string;
  isSelected: boolean;
  onClick:()=>void;
};

function Square({ isDark, piece, isSelected,onClick }: SquareProps) {
  return (
    <div className={`square ${isDark ? "dark" : "light"} ${isSelected ? "selected" : ""}`}
    onClick={onClick}>
      {pieceSymbols[piece]}
    </div>
  );
}

export default Square;