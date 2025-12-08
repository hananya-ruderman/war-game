import input from "analiza-sync";
import deckFuncs from "../utils/deck.js";
import playerUtils from "../utils/players.js"

function initGame() {
    const suits = ["H", "S", "C", "D"]
    const ranks = [2, 3, 4, 5, 6, 7, 8, 9, 10, "J", "Q", "K", "A"]

    console.log("game is about to start")
    const userName = input("enter your name:\n")
    const player = playerUtils.createPlayer(userName)
    const ai = playerUtils.createPlayer()
    const deck = deckFuncs.createDeck(ranks, suits)
    const shuffledDeck = deckFuncs.shuffle(deck)
    let copyedShuffleDeck = [...shuffledDeck]
    player.hand.push(...copyedShuffleDeck.splice(copyedShuffleDeck.length / 2, copyedShuffleDeck.length / 2))
    ai.hand.push(...copyedShuffleDeck)
    playRound(player, ai)
    console.log("game over, it was fun")

}

function compareCards(playerCard, aiCard) {
    if (playerCard.value > aiCard.value) return "player"
    else if (aiCard.value > playerCard.value) return "ai"
    else if (aiCard.value == playerCard.value) return "war"
}

function playRound(player, ai) {
    let war = []
    while (player.hand?.length && ai.hand?.length) {
        let playerCard = player.hand.pop()
        console.log(`card of Player:`, playerCard)
        let aiCard = ai.hand.pop()
        console.log(`card of AI:`, aiCard)
        switch (compareCards(playerCard, aiCard)) {
            case "player":
                player.wonPile.push(playerCard, aiCard)
                console.log(player.name, "took this one")
                if (war.length) {
                    player.wonPile.push(...war)
                    war = []
                }
                break;
            case "ai":
                ai.wonPile.push(playerCard, aiCard)
                console.log("ai took this one")
                if (war.length) {
                    ai.wonPile.push(...war)
                    war = []
                }
                break;
            case "war":
                console.log("it's a war!!!")
                for (let round = 0; round < 3; round++) {
                    let playerCard = player.hand.pop()
                    let aiCard = ai.hand.pop()
                    war.push(playerCard, aiCard)

                }
        }
        input('press enter to contenue')
    }


    if (player.wonPile.length > ai.wonPile.length) {
        console.log(player.name, "is won")
        console.log(`the winner has: ${player.wonPile.length} cards`)
    }
    else if (player.wonPile.length < ai.wonPile.length) {
        console.log("the ai is won")
        console.log(`the winner has: ${ai.wonPile.length} cards`)

    }
    else {console.log("equal")}
}

export default { initGame, playRound, compareCards }