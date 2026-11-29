// The server will be the part that fetches the outside API and sends back what's needed.

import "dotenv/config";
import express from "express";
import { MongoClient, ObjectId } from "mongodb";

let app = express();
let port = process.env.PORT || 3000;

app.use(express.json());
app.use(express.static("public"));

let client = new MongoClient(process.env.MONGODB_URI);
await client.connect();
console.log("Connected to MongoDB");

let database = client.db("cardGameDB");
let streakScores = database.collection("streakScores");

app.get("/newdeck", async (req,res) => {
    let response = await fetch("https://deckofcardsapi.com/api/deck/new/shuffle/?deck_count=1");
    let json = await response.json();
    res.send(json);
}) // Get a new deck.

app.get("/drawcard/:deckID", async (req, res) => {
    let deckID = req.params.deckID

    let card = await fetch("https://deckofcardsapi.com/api/deck/" + deckID + "/draw/?count=1");
    let json = await card.json();

    res.send(json);
}) // Drawing a card from a given deck.

app.get("/discard/:deckID/:cardCode", async (req,res) => {
    let cardCode = req.params.cardCode;
    let deckID = req.params.deckID;

    let response = await fetch("https://deckofcardsapi.com/api/deck/" + deckID + "/pile/trash/add/?cards=" + cardCode);
    let json = await response.json();
    res.send(json);
}) // Discarding a card from the deck and moving it into a pile ("trash").

app.get("/returnCardsAndShuffle/:deckID", async (req, res) => {
    let deckID = req.params.deckID;

    let response = await fetch("https://deckofcardsapi.com/api/deck/" + deckID + "/pile/trash/return/");
    // Returns everything from the discarded ("trash") cards pile back to the main deck.
    let jsonOne = await response.json();
    
    let responseTwo = await fetch("https://deckofcardsapi.com/api/deck/" + deckID + "/shuffle/");
    // Shuffle the deck.
    let jsonTwo = await responseTwo.json();
    
    res.send(jsonOne,jsonTwo);
}) // Return cards from the trash pile back to the main deck. Then, shuffle them.

app.post("/postScore", async (req, res) => {
   
    let scoreSubmission = {
        username : req.body.username,
        score: req.body.score
    }

    await streakScores.insertOne(scoreSubmission);

    let test = streakScores.find({});
    let allScores = await test.toArray();
    res.json(allScores);
}) // Post username and score to the MongoDB database.

app.get("/leaderboard", async (req, res) => {
    let test = streakScores.find({
    }).sort({score: -1, username: -1}).limit(10); 
    // Should sort by score, then username in ascending order.
    let allScores = await test.toArray();
    
    res.json(allScores);
} 
) // Return the top 10 usernames/scores, sorted by highest score then username alphabetically.

app.listen(port, () => {
    console.log("Server running.");
});
