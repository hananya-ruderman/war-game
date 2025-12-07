const suits = ["H", "S", "C", "D"]
const ranks = [2, 3, 4, 5, 6, 7, 8, 9, 10, "J", "Q", "K", "A"]


let deck = []
function createDeck(ranks, suits) {
    const values = [...ranks];
    [values[9], values[10], values[11], values[12]] = [11, 12, 13, 14];
    ranks.forEach((rank) => {
        suits.forEach((suit) => {
            deck.push(createCard(rank, suit, values[ranks.indexOf(rank)]))
        })

    });
    return deck

}

function createCard(rank, suit, value) {

    let card = { suit, rank, value }
    return card
}


function shuffle(deck) {
    for (let shuffeles = 1000; shuffeles > 0; shuffeles--) {

        let idx1 = Math.floor(Math.random() * deck.length);
        let idx2 = Math.floor(Math.random() * deck.length);
        if (idx1 == idx2) {
            continue
        }
        else {
            let a = deck[idx1]
            let b = deck[idx2]
            deck[idx1] = b
            deck[idx2] = a
        }

    } return deck
}



shuffle(createDeck(ranks, suits))
console.log(deck)


