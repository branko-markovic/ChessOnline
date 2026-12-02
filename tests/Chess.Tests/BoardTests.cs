using Chess.Core;

namespace Chess.Tests;

public class BoardTests
{
    [Fact]
    public void StartingPosition_HasWhiteKingOnE1()
    {
        // Arrange
        Board board = new Board();
        board.SetupStartingPosition();

        // Act
        Piece? piece = board.GetPiece("e1");

        // Assert
        King king = Assert.IsType<King>(piece);
        Assert.Equal(PieceColor.White, king.Color);
    }
}