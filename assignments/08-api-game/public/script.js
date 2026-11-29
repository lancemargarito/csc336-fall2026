let startForm = document.querySelector("#startForm");
let lowerHigherForm = document.querySelector("#lowerHigherForm");

let cardDiv = document.querySelector("#cardDiv");
let leaderboardDiv = document.querySelector("#leaderboardDiv");

let currentDeck;

// These will hold the card json.
let previousCard = {}; // placeholder;
let currentCard;
let nextCard;

let streak = 0;

let specialCards = {
    "ACE": 1,
    "JACK": 11,
    "QUEEN": 12,
    "KING": 13
}

let suits = {
    "SPADES": 4,
    "HEARTS": 3, 
    "DIAMONDS": 2, 
    "CLUBS": 1 
} // The closest thing I can find to a universally agreed upon suit ranking is
// reverse alphabetical so that's what this game will use.

async function getDeck() {
    let newDeck = await fetch("https://card-game-0kfd.onrender.com/newdeck");
    let json = await newDeck.json();
    return json;
} // Fetches deck JSON object from server.

async function drawCard() {
    let card = await fetch("https://card-game-0kfd.onrender.com/drawcard/" + currentDeck.deck_id)
    let json = await card.json();
    return json;
} // Fetches card JSON from server.

async function discardCard(code) {
    let response = await fetch("https://card-game-0kfd.onrender.com/discard/" + currentDeck.deck_id + "/" + code);
    let json = await response.json();
    return json;
}   // Calls server to tell cards of decks API to remove a card from the main deck and move it to another pile. Don't actually need JSON but couldn't it to work otherwise.

async function returnCardsAndShuffle() {
    let response = await fetch("https://card-game-0kfd.onrender.com/returnCardsAndShuffle/" + currentDeck.deck_id);
    let json = await response.json();
    return json;
} // Calls server to return all discarded cards, then shuffle the whole deck. Same thing about not needing JSON.

async function fetchTopScores() {
    let response = await fetch("https://card-game-0kfd.onrender.com/leaderboard");
    let json = await response.json();
    return json;
} // Fetches top 10 scores from server.

function render() {
    cardDiv.innerHTML = "";
    lowerHigherForm.innerHTML = "";

    if (!(Object.keys(previousCard).length == 0)) {
        let previousCardDiv = document.createElement("div");
        previousCardDiv.innerHTML = "The previous card was the " + previousCard.cards[0].value + " of " + previousCard.cards[0].suit;
        cardDiv.append(previousCardDiv);
    }
    
    let currentCardDiv = document.createElement("div");
    currentCardDiv.innerHTML = "Your current card is the " + currentCard.cards[0].value + " of " + currentCard.cards[0].suit;
    cardDiv.append(currentCardDiv);

    let questionDiv = document.createElement("div");
    questionDiv.innerHTML = "Will the next card be of higher or lower value?";
    cardDiv.append(questionDiv);

    let streakDiv = document.createElement("div");
    streakDiv.innerHTML = "Your streak is " + streak + "!";
    cardDiv.append(streakDiv);

    if (!(Object.keys(previousCard).length == 0)) {
        let previousCardImageDiv = document.createElement("img");
        previousCardImageDiv.src = previousCard.cards[0].image;
        cardDiv.append(previousCardImageDiv);
        // Display the previousCard only once there is one.
    }

    let currentCardImage = document.createElement("img");
    currentCardImage.src = currentCard.cards[0].image;
    cardDiv.append(currentCardImage);

    let nextCardImageDiv = document.createElement("img");
    nextCardImageDiv.src = "https://deckofcardsapi.com/static/img/back.png" // I'm handling something from the deck of cards API directly here. This is a test to see if it works.
    cardDiv.append(nextCardImageDiv);

    let lowerButton = document.createElement("button");
    lowerButton.value = "lower";
    lowerButton.innerHTML = "Lower!";
    lowerHigherForm.append(lowerButton);

    let higherButton = document.createElement("button");
    higherButton.value = "higher";
    higherButton.innerHTML = "Higher!";
    lowerHigherForm.append(higherButton);

} // Renders everything displayed after starting: higherLowerForm, the card descriptions, and the card images.

async function leaderboardRender() {
    leaderboardDiv.innerHTML = "";

    leaderboardDiv.innerHTML = "Leaderboard: Top 10"

    let scores = await fetchTopScores();
    console.log(scores)

    scoresLength = scores.length    

    for (let i = 0; i < scores.length; i++) {
        let div = document.createElement("div");
        div.innerHTML = (i+1) + ".  Username: " + scores[i].username + "   Score: " + scores[i].score;
        leaderboardDiv.append(div);
    }

}   // Renders the leaderboard at the bottom.

async function lossRender() {
    cardDiv.innerHTML = "";
    lowerHigherForm.innerHTML = "";

    let lostDiv = document.createElement("h1");
    lostDiv.innerHTML = "You lost!"
    cardDiv.append(lostDiv);

    let streakDiv = document.createElement("div");
    streakDiv.innerHTML = "Your streak was " + streak + "!";
    cardDiv.append(streakDiv);

    let scoreSubmissionForm = document.createElement("form");
    lowerHigherForm.append(scoreSubmissionForm);

    let usernameInput = document.createElement("input");
    usernameInput.placeholder = "Enter username";
    scoreSubmissionForm.append(usernameInput);

    let submitButton = document.createElement("button");
    submitButton.innerHTML = "Submit"
    scoreSubmissionForm.append(submitButton);
    
    scoreSubmissionForm.addEventListener("submit", (e) => {
        e.preventDefault();

        scoreSubmissionForm.innerHTML = ""; // Remove form so you can't repeatedly submit your score from the same game.

        let allRecordsTest = postScore(String(usernameInput.value), Number(streak));
        console.log(allRecordsTest);
        leaderboardRender();

    })
} // Renders the things the player sees after losing, including being able to submit their username and score to the leaderboards (backend and mongoDB).

async function postScore(username, score) {
    let message = await fetch("https://card-game-0kfd.onrender.com/postScore", {
        method: "POST",
        headers: {"Content-Type": "application/json"},
        body: JSON.stringify(
            {username:username,
            score: score}
        )
    })

    let json = await message.json();
    return json;
} // Actual call to server to post their username and score.

function compareCards(current, next) {
    let currentValue = 0;
    let nextValue = 0;

    let currentSuit = 0;
    let nextSuit = 0;

    if (!(current.value in specialCards)) {
        currentValue = Number(current.value);
    } else {
        currentValue = specialCards[current.value];
    }

    if (!(next.value in specialCards)) {
        nextValue = Number(next.value);
    } else {
        nextValue = specialCards[next.value];
    }

    currentSuit = suits[current.suit];
    nextSuit = suits[next.suit];

    if (nextValue > currentValue) {
        return 1;
    } else if (currentValue > nextValue) {
        return 0;
    } else {
        if (nextSuit > currentSuit) {
            return 1;
        } else if (currentSuit > nextSuit) {
            return 0;
        }
    }
        
}  // Turns card values and suits into numerical values, then compares them. Returns 0 if the nextcard was lower than the currentcard, or 1 if it was higher.

startForm.addEventListener("submit", async (e) => {
    e.preventDefault();
    currentDeck = await getDeck();

    console.log("Deck:")
    console.log(currentDeck.deck_id)

    currentCard = await drawCard();
    nextCard = await drawCard()

    render();
    leaderboardRender();
    
    startForm.remove();

    console.log(currentCard.cards[0].value + " of " + currentCard.cards[0].suit);
    console.log(nextCard.cards[0].value + " of " + nextCard.cards[0].suit);
    
}) // currentCard is dependent on NextCard in the actual main game loop (below), so to start the player has to click the start to have the game begun in this event listener.
// Other than that, this fetches the cards and renders everything to start the game.

lowerHigherForm.addEventListener("submit", async (e) => {

    e.preventDefault(); // Preventing page from loading after clicking either button.

    let clickedButton = e.submitter; // Checking which button was clicked.

    let result = compareCards(currentCard.cards[0],nextCard.cards[0]);

    if (
        ((clickedButton.value == "lower") && (result == 0))
        ||
        ((clickedButton.value == "higher") && (result == 1))
    ) // If the player was right, add one to their streak.
    {
        streak += 1;
    } else { // If the player was wrong.
        lossRender();
        return;
    }
    
    if (!(Object.keys(previousCard).length == 0)) { // Discard only if not empty, like at the start.
        await discardCard(previousCard.cards[0].code);
    }

    await discardCard(currentCard.cards[0].code); 

    previousCard = currentCard;
    currentCard = nextCard;

     console.log("Remaining cards: " + currentCard.remaining);

    if (nextCard.remaining < 1) { // Card json has the number of remaining cards in deck (that aren't in a pile).
        console.log("Shuffling the deck...");
        await returnCardsAndShuffle();
    }

    nextCard = await drawCard();

    console.log("Current card: " + currentCard.cards[0].value, currentCard.cards[0].suit);
    console.log("Next card: " + nextCard.cards[0].value, nextCard.cards[0].suit);
    // console.log("Button clicked: " + clickedButton.value)

    render();

}) 

// After beginning the game this event listener takes over.
// Checks if result matches up with what the player guessed, if so it draws new cards and updates the streak.
// Otherwise, it brings up the loss screen and lets the player submit their username and score.
// The game uses 1 deck, so whenever the cards run out all discarded cards are returned to the deck and shuffled.



