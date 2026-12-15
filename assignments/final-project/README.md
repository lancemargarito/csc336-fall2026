<h1> https://bookclub-bulletinboard.onrender.com </h1>

This app is meant to serve as a bullet board for a hypothetical book, where you can add books and organize them according to where they've already been read, are being read, or are planned to be read in the future. You can add the book's title, author, genre, synopsis (optional) and queue category ("Finished", "Reading", "Plan to Read"), which are then saved on mongodb. 

AddBookForm is used to display the form to add books and actually add them. Books displays information on the books and the drag and drop context for them, and handles changes made when dragging them.  Droppable and Draggable are the droppable and draggable elements from dnd-kit. App.jsx just fetches and loads the book data and actually displays all the other elements.

<h3> Going Deeper</h3>
For the going deeper requirement, I picked to work with a library (dnd-kit). 

When opening the page, the book information for each book is passed and stored as a draggable element, while the queue categories are columns that are droppable elements (when you can drag the books onto to sort them). Whenever you switch the books between the categories, the category for the book is updated on mongoDB. Look at Draggable, Droppable, and Books.