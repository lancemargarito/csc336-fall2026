import {DragDropProvider} from "@dnd-kit/react";
import {Draggable} from "./Draggable.jsx"
import {Droppable} from "./Droppable.jsx"

// Displaying books (draggables) onto the columns (droppables), and updating them accordingly.
export default function Books({books, setBooks}) {
    
  let categories = ["Finished", "Reading", "Plan to Read"];

  async function moveBook(event) {
    let source = event.operation.source; // the book that's being dragged
    let destination = event.operation.target; // where its being dragged to

    if (destination == null) { // Return if dragged out of the droppable area
      return;
    }

    if (event.canceled) { // Once you stop dragging.
      return;
    }

    // The dragged book is changed according to its destination
    setBooks((originaList) => {
      let updatedBooks = [];

      for (let book of originaList) {

        if (book._id === source.id) {
          let updatedBook = {
            _id: book._id,
            title: book.title,
            author: book.author,
            genre: book.genre,
            synopsis: book.synopsis,
            category: destination.id
          };

          updatedBooks.push(updatedBook);

        } else { updatedBooks.push(book);}
      }
      return updatedBooks; });

    let response = await fetch("/api/books/" + source.id, {
      method: "PUT",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ category: destination.id }),
    }); //update book category

    setBooks(await response.json());
  }

  async function deleteBook(id) { // Delete books given an ID.

    setBooks((list) => list.filter((b) => b._id != id));

    let response = await fetch("/api/delete/" + id, {method: "DELETE"});
    let json = await response.json();
    
    setBooks(json);
  }


let categoryColumns = [];

// For each column (book queue), add the books from that column and their information as a droppable.
// The columns are draggable areas. Returns the entire drag drop provider.
for (let category of categories) {
  let bookCards = [];

  for (let book of books) {
    if (book.category == category) {

      bookCards.push(
        <Draggable key={book._id} id={book._id}>
          <h3> {book.title} </h3>
          <div> {book.author} </div>
          <div>{book.genre}</div>
          <div>{book.synopsis}</div>
          <button onClick={() => deleteBook(book._id)}> Delete </button>

        </Draggable>
      );
    }
  }

  categoryColumns.push(
    <div key={category}>
      <h2>{category}</h2>

      <Droppable id={category}>
        {bookCards}
      </Droppable>
    </div>
  );
}

return (
  <DragDropProvider onDragEnd={moveBook}>
    <div style={{ display: "flex", justifyContent: "center" }}>
      {categoryColumns}
    </div>
  </DragDropProvider>
);

}

