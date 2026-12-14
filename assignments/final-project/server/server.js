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
let games = database.collection("games");

// Generates a chess board with pieces placed according to the rules of Chess 960:
// Bishops are randomly placed but on opposite color squares, bishops and queen are randomly placed from remaining squares, then rook, king, rook (king has to be between rooks). Pawns take their normal placement.
function generateBoard() {

    let whiteBackRank = ["", "", "", "", "", "", "", ""];
    let blackBackRank = ["", "", "", "", "", "", "", ""];
    
    let blackPawnRank = []
    let whitePawnRank = []

    // Pawns for both sides.
    for (let i = 0; i < 8; i++) {
        blackPawnRank[i] = "blackPawn";
        whitePawnRank[i] = "whitePawn";
    }

    let queen = false;
    let knights = false;
    
    let oppositeColorBishopSquare = [0, 2, 4, 6][Math.floor(
        (Math.random() * 4)
    )];

    let sameColorBishopSquare = [1, 3, 5, 7][Math.floor(
        (Math.random() * 4)
    )];

    whiteBackRank[oppositeColorBishopSquare] = "whiteBishop"; //oppositeColor
    whiteBackRank[sameColorBishopSquare] = "whiteBishop"; //sameColor

    blackBackRank[oppositeColorBishopSquare] = "blackBishop"; //oppositeColor
    blackBackRank[sameColorBishopSquare] = "blackBishop"; //sameColor

    while (true) { 

        let queenSquare = Math.floor(Math.random() * 8);
        let one = Math.floor(Math.random() * 8)
        let two = Math.floor(Math.random() * 8)

        // If queen hasn't previously been placed and the proposed index is empty.
        if (!(whiteBackRank.includes("whiteQueen")) && whiteBackRank[queenSquare] == "") {
            whiteBackRank[queenSquare] = "whiteQueen";
            blackBackRank[queenSquare] = "blackQueen";
            queen = true;
        } 

        // If the index of knight one and two aren't the same, and the spots of both indexes are empty.
        if ((one != two) && (whiteBackRank[one] == "") && whiteBackRank[two] == "") {
            whiteBackRank[one] = "whiteKnight";
            blackBackRank[one] = "blackKnight";

            whiteBackRank[two] = "whiteKnight";
            blackBackRank[two] = "blackKnight";
            knights = true;
        }

        if (queen && knights) {
            break;
        }
    }

    // By this point there's only three spots left, and the king HAS to be in the middle of the rooks, so we place rook, king, rook.
    whiteBackRank[whiteBackRank.indexOf("")] = "whiteRook";
    blackBackRank[blackBackRank.indexOf("")] = "blackRook";

    whiteBackRank[whiteBackRank.indexOf("")] = "whiteKing";
    blackBackRank[blackBackRank.indexOf("")] = "blackKing";

    whiteBackRank[whiteBackRank.indexOf("")] = "whiteRook";
    blackBackRank[blackBackRank.indexOf("")] = "blackRook";

    let board = [
        blackBackRank, blackPawnRank,
        [], [], [], [],
        whitePawnRank, whiteBackRank
    ];

    for (let i = 2; i < 6; i++) {
        for (let j = 0; j < 8; j++) {
            board[i][j] = null;
        }
    }

    return board;
}

// plan is for users to play multiple games at a time and fetch them by logging in
// I don't think I'll save here to mongodb so that white actually has to do a move before saving
// tested and can confirm it correctly sends a generated chess 960 board to the frontend (with valid positions)
app.get("/api/newGame/", async (req, res) => {
    let newBoard = generateBoard();
    res.json(newBoard);
})

app.post("/api/postGame/:user", async (req, res) => {
    let game = {
        user: req.params.user,
        board: req.body.board
    };

    let postedGame = await games.insertOne(game);
    let gameID = postedGame.insertedId; // Gives me the ID from posted game, which I'll need to keep track of the game.

    res.json({
        gameID: gameID,
        game: game
    });
});

// Have NOT tested yet.
app.put("/api/updateBoard/:user/:id", async (req, res) => {
    let game = {
        user: req.params.user,
        game_id: req.params.id,
        board: req.body.board
    };

    await games.updateOne(
        {_id: game_id},
        {
        $set: {text: board}
        }
    )

    let returnedGame = games.find({game_id});
    res.json(returnedGame); // need to test this out

})


app.listen(port, () => {
    console.log("Server running at http://localhost:" + port);
});