function createPlayer(name = "AI") {
    player = { name: name, hand: [], wonPile: [] }
    return player
}

export default {createPlayer}