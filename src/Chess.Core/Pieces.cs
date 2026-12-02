namespace Chess.Core;

public class Pawn : Piece
{
    public Pawn(PieceColor color) : base(color) { }
    protected override char Letter => 'p';
}

public class Knight : Piece
{
    public Knight(PieceColor color) : base(color) { }
    protected override char Letter => 'n';
}

public class Bishop : Piece
{
    public Bishop(PieceColor color) : base(color) { }
    protected override char Letter => 'b';
}

public class Rook : Piece
{
    public Rook(PieceColor color) : base(color) { }
    protected override char Letter => 'r';
}

public class Queen : Piece
{
    public Queen(PieceColor color) : base(color) { }
    protected override char Letter => 'q';
}

public class King : Piece
{
    public King(PieceColor color) : base(color) { }
    protected override char Letter => 'k';
}