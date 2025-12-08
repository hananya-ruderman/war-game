function createPlayer(name = "AI") {
    const player = { name: name, hand:[], wonPile: [] }
    return player
}

export default {createPlayer}