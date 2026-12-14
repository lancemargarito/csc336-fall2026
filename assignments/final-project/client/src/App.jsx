import { useState } from 'react'
import './App.css'

function App() {

  const [boardState, setBoard] = useState([]) // Will need to redraw the board repeatedly.
  const [username, setUsername] = useState("") // Won't use yet but will need to.

  async function getNewBoard() {
    let response = await fetch("/api/newGame");
    let json = await response.json()
    console.log(json);
    setBoard(json);
  }

  async function postBoard() {
    let sentBoard = await fetch("/api/postGame/" + username, {
      method: "POST",
      headers: {"Content-Type": "application/json"},
      body: JSON.stringify({board: boardState})
    });

    await sentBoard.json();
  }

  function isEmpty(a, b) {
    return boardState[a][b] == null;
  } // Checks the chess board array at [a][b];

  function occupiedBy(a, b) { // Should only use if isEmpty returns false
      let piece = String(boardState[a][b]);

      if (piece.includes("black")) {
          return 1;
      } else if (piece.includes("white")) {
          return 0;
      }
      return null;
  }

  function isEmpty(a, b) {
      return boardState[a][b] == null;
  }


  function occupiedBy(a, b) { // returns 1, 0, or null depending on which color is on a square
    let piece = boardState[a][b];

    if (piece == null) return null;

    if (piece.includes("black")) return 1;
    if (piece.includes("white")) return 0;

    return null;
  }

  function isEnemy(a, b, pieceColor) {
      let occupant = occupiedBy(a, b);

      return occupant != null && occupant != pieceColor;
  }

  function isFriendly(a, b, pieceColor) {
      return occupiedBy(a, b) == pieceColor;
  }

  // Checking whether the squares between previous and new position is clear 
  function isPathClear(a, b, a2, b2) {
    let rowStep = Math.sign(a2 - a);
    let colStep = Math.sign(b2 - b);

    let row = a + rowStep;
    let col = b + colStep;

    while (
      row != a2 
      || 
      col != b2
      ) 
      {
      if (!isEmpty(row, col)) {
        return false;
      }

      row += rowStep;
      col += colStep;
      }

      return true;
  }

  function verifyMove(piece_, previousPosition, newPosition) {
    let piece = piece_.replace("white", "").replace("black","").toLowerCase();
    let pieceColor = occupiedBy(a, b);

    let [a, b] = previousPosition;
    let [a2, b2] = newPosition;

    // Cannot move to the same square.
    if (a == a2 && b == b2) {
      return false;
    }
    
    if (isFriendly(a2, b2, pieceColor)) {
        return false; // Can't capture your own pieces.
    }

    let rowMovement = a2 - a;
    let columnMovement = b2 - b;

    let absoluteRowMovement = Math.abs(rowMovement);
    let absoluteColumnMovement = Math.abs(columnMovement);

    let direction;
    let startingRow;

    if (piece == "pawn") {

      // Correct direction and initial pawn row depend on pawn color
      if (pieceColor == 0) {
        direction = -1;
        startingRow = 6;
      } else {
        direction = 1;
        startingRow = 1;
      }

    // ONLY as it's first move and if clear.
      if (
        columnMovement == 0 
        &&
        a == startingRow 
        &&
        rowMovement == direction * 2 
        &&
        isEmpty(a + direction, b) 
        &&
        isEmpty(a2, b2)
      ) {
        return true;
      }

      // Otherwise one at a time.
      if (
        columnMovement == 0 
        &&
        rowMovement == direction 
        &&
        isEmpty(a2, b2)
      ) {
          return true;
      }

      // Capturing diagonally.
      if (
        absoluteColumnMovement == 1 
        &&
        rowMovement == direction 
        &&
        isEnemy(a2, b2, pieceColor)
      ) {
        return true;
      }

      return false;
    }

    if (piece == "knight") { // L shape
      return (
      (absoluteRowMovement == 2 && absoluteColumnMovement == 1) 
      ||
      (absoluteRowMovement == 1 && absoluteColumnMovement == 2)
        );
    }

      if (piece == "bishop") {
        if (absoluteRowMovement != absoluteColumnMovement) {
          return false;
        } // Diagonals mean they always vertical/horizontal movement always has to be the same.

        return isPathClear(a, b, a2, b2);
    }

    if (piece == "rook") {
        if (rowMovement != 0 && columnMovement != 0) {
          return false;
        } // Never moving in both directions at same time.

        return isPathClear(a, b, a2, b2);
    }

    if (piece == "queen") {
      if (
        !(rowMovement == 0 || columnMovement == 0)
        &&
        !(absoluteRowMovement == absoluteColumnMovement)
      ) {
        return false
      } // Only either straight or diagonal movement

        return isPathClear(a, b, a2, b2);
    }

    if (piece == "king") {
      return absoluteRowMovement <= 1 && absoluteColumnMovement <= 1;
    }

    // otherwise
    return false;
  }

  async function updateBoard() {

  }
  
  function test() {
    setUsername("hello");
  }

  return (
    <>
    <button onClick={postBoard}> Click here to send the current board </button>
    <button onClick={getNewBoard}> Click for new board! </button>
    <div> Here's the board: {boardState} </div>

    <button onClick={test}> username test </button>
    <div> username: {username} </div>
    </>
  );

}

export default App
