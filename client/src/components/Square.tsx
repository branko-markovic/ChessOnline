const pieceSymbols: Record<string, string> = {
  K: "♔", Q: "♕", R: "♖", B: "♗", N: "♘", P: "♙",
  k: "♚", q: "♛", r: "♜", b: "♝", n: "♞", p: "♟",
};

type SquareProps = {
  isDark: boolean;
  piece: string;
};

function Square({ isDark, piece }: SquareProps) {
  return (
    <div className={isDark ? "square dark" : "square light"}>
      {pieceSymbols[piece]}
    </div>
  );
}

export default Square;