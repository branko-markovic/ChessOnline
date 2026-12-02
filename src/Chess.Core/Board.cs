namespace Chess.Core;

public class Board
{
    private readonly Piece?[,] _squares = new Piece?[8, 8];

    public void SetupStartingPosition()
    {
        PieceType[] backRank =
        {
            PieceType.Rook, PieceType.Knight, PieceType.Bishop, PieceType.Queen,
            PieceType.King, PieceType.Bishop, PieceType.Knight, PieceType.Rook
        };

        for (int file = 0; file < 8; file++)
        {
            _squares[0, file] = Piece.Create(backRank[file], PieceColor.White);
            _squares[1, file] = new Pawn(PieceColor.White);
            _squares[6, file] = new Pawn(PieceColor.Black);
            _squares[7, file] = Piece.Create(backRank[file], PieceColor.Black);
        }
    }

    public void MovePiece(string from, string to)
    {
        int fromFile = from[0] - 'a';
        int fromRank = from[1] - '1';
        int toFile = to[0] - 'a';
        int toRank = to[1] - '1';

        _squares[toRank, toFile] = _squares[fromRank, fromFile];
        _squares[fromRank, fromFile] = null;
    }

    public override string ToString()
    {
        string result = "";

        for (int rank = 7; rank >= 0; rank--)
        {
            string line = $"{rank + 1} ";

            for (int file = 0; file < 8; file++)
            {
                Piece? piece = _squares[rank, file];
                line += piece == null ? ". " : $"{piece.Symbol()} ";
            }

            result += line + "\n";
        }

        result += "  a b c d e f g h";
        return result;
    }
        public Piece? GetPiece(string square)
    {
        int file = square[0] - 'a';
        int rank = square[1] - '1';
        return _squares[rank, file];
    }
}