import input from "analiza-sync";
import deckFuncs from "../utils/deck.js";
import createPlayer from "../utils/players.js"

function initGame() {
    const suits = ["H", "S", "C", "D"]
    const ranks = [2, 3, 4, 5, 6, 7, 8, 9, 10, "J", "Q", "K", "A"]
    let deck = []
    console.log("game is about to start")
    let userName = input("enter your name")
    let player = createPlayer(userName)
    let ai = createPlayer()
    deck = deckFuncs.createDeck(ranks, suits)
    let shuffledDeck = deckFuncs.shuffle(deck)
    let copyedShuffleDeck = [...shuffledDeck]
    player.hand.push(copyedShuffleDeck.splice(a.length / 2, a.length))
    ai.hand.push(shuffledDeck(copyedShuffleDeck))
    playRound(player, ai)
    console.log("game over, it was fun")

}

function compareCards(playerCard, aiCard) {
    if (playerCard.value > aiCard.value) return "player"
    else if (aiCard.value > playerCard.value) return "ai"
    else if (aiCard.value == playerCard.value) return "war"
}

function playRound(player, ai) {
    while (player.hand && ai.hand) {
        playerCard = player.hand.pop()
        aiCard = ai.hand.pop()
        switch (compareCards(playerCard, aiCard)) {
            case "player":
                player.wonPile.push(...playerCard, aiCard)
                break;
            case "ai":
                ai.wonPile.push(...playerCard, aiCard)
                break;
            case "war":
                break;
        }
    }
    if (player.hand) console.log("the player is won")
    else if (ai.hand) console.log("the ai is won")
}

export default {initGame, playRound, compareCards}