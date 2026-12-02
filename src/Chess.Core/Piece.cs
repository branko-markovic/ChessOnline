namespace Chess.Core;

public abstract class Piece
{
    public PieceColor Color{get;}

    protected Piece(PieceColor color)
    {
        Color = color;
    }

    protected abstract char Letter{get;}

    public char Symbol()
    {
        return Color == PieceColor.White? char.ToUpper(Letter) : Letter;
    }

    public static Piece Create(PieceType type, PieceColor color)
    {
        return type switch
        {
            PieceType.Pawn => new Pawn(color),
            PieceType.Knight => new Knight(color),
            PieceType.Bishop => new Bishop(color),
            PieceType.Rook => new Rook(color),
            PieceType.Queen => new Queen(color),
            PieceType.King => new King(color),
            _=> throw new ArgumentException($"Unknown piece type: {type}")
        };
    }
}