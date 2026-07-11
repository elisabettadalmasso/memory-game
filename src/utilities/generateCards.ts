export interface Card {
    id: number
    image: string
    isFlipped: boolean
    isMatched: boolean
}

export function generateCards(): Card[] {
    const images = ["🍎", "🍌", "🍇", "🍓", "🍍", "🥝", "🍉", "🍒"]
    const doubleImages = [...images, ...images ]
    doubleImages.sort(() => Math.random() -0.5)

    const cards = doubleImages.map((emoji, index )=> {
        return {
            id: index +1,
            image: emoji,
            isFlipped: false,
            isMatched: false,
        }
    })
    return cards
}