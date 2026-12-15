import "dotenv/config";
import express from "express";
import { MongoClient, ObjectId } from "mongodb";

const app = express();
let port = process.env.PORT || 3000;

// public/ is where Vite puts the built React app (see client/vite.config.js).
app.use(express.json());
app.use(express.static("public"));

let client = new MongoClient(process.env.MONGODB_URI);
await client.connect();
console.log("Connected to MongoDB");

let database = client.db("csc336-finalProject")
let books = database.collection("books");

app.get("/api/books", async (req, res) => { // Fetch all books
    let cursor = books.find({});
    let allBooks = await cursor.toArray();
    res.json(allBooks)
})

app.post("/api/addbook", async (req, res) => { // Add a book to database, return all books.
    let newBook = {
        author: req.body.author,
        title: req.body.title,
        genre: req.body.genre,
        synopsis: req.body.synopsis,
        category: req.body.category // Will be for the columns (have read, reading, planning to read)
    }

    await books.insertOne(newBook);

    let cursor = books.find({});
    let allBooks = await cursor.toArray();
    res.json(allBooks);
})

app.delete("/api/delete/:id", async (req, res) => { // Delete a book given it's ID, return remaining books.
    let id = new ObjectId(req.params.id)

    await books.deleteOne({_id: id});

    let cursor = books.find({});
    let allBooks = await cursor.toArray();
    res.json(allBooks);
})

// Update the category of a book. Only used when dragging a book between different columns. Returns all books.
app.put("/api/books/:id", async (req, res) => {
    let id = new ObjectId(req.params.id);

    await books.updateOne({ _id: id }, { $set: { category: req.body.category } });

    let allBooks = await books.find({}).toArray();
    res.json(allBooks);
})

app.listen(port, () => {
    console.log("Server running at:" + port);
});