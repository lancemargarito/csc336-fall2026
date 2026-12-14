import { useEffect, useState } from 'react'
import './App.css'
import Books from './Books.jsx'

function App() {
  const [books, setBooks] = useState([])

  async function fetchBooks() {
    let response = await fetch("/api/books");
    let json = await response.json();
    setBooks(json);
  }

  useEffect(() => {
    fetchBooks();
  }, []);

  return (
    <>
    <h1> The reading bulletin board </h1>
    <Books books={books} />
    </>
  );
  

}

export default App
