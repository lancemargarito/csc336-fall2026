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
