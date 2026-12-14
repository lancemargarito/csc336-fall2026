import { useEffect, useState } from 'react'
import './App.css'
import Books from './Books.jsx'
import AddBookForm from './AddBookForm.jsx'

function App() {
  const [books, setBooks] = useState([])

  async function fetchBooks() {
    let response = await fetch("/api/books");
    let json = await response.json();
    setBooks(json);
  }

  useEffect(() => {
    fetchBooks(); // fetch all the books, then set it into books array
  }, []);

  return (
    <>
    <h1> Book Club Bulletin Board! </h1>
    <AddBookForm setBooks={setBooks} />
    <Books books={books} setBooks={setBooks}/>
    </>
  );
}

export default App
