import { useEffect, useState } from 'react'
import { type Card, generateCards } from './utilities/generateCards'

export default function App() {
  const [cards, setCards] = useState<Card[]>([])
  const [flippedIds, setFlippedIds] = useState<number[]>([])

  useEffect(() => {
    setCards(generateCards())
  }, [])

  function handleCardClick(id: number) {
    const cardClicked = cards.find((card) => card.id === id)

    if (cardClicked?.isFlipped || cardClicked?.isMatched) {
      return
    }
    if (flippedIds.length >= 2) {
      return
    }

    const updatedCards = cards.map((card) => {
      if (card.id === id) {
        return { ...card, isFlipped: true }
      }
      return card
    })
    setCards(updatedCards)
    const newFlippedIds = [...flippedIds, id]
    setFlippedIds(newFlippedIds)
  }

  useEffect(() => {
    if (flippedIds.length === 2) {
      const firstCard = cards.find((card) => card.id === flippedIds[0])
      const secondCard = cards.find((card) => card.id === flippedIds[1])

      if (firstCard?.image === secondCard?.image) {
        const updatedCards = cards.map((card) => {
          if (card.id === firstCard?.id || card.id === secondCard?.id) {
            return { ...card, isMatched: true }
          }
          return card
        })
        setCards(updatedCards)
        setFlippedIds([])
      } else {
        setTimeout(() => {
          const updatedCards = cards.map((card) => {
            if (card.id === firstCard?.id || card.id === secondCard?.id) {
              return { ...card, isFlipped: false }
            }
            return card
          })
          setCards(updatedCards)
          setFlippedIds([])
        }, 1000)
      }
    }
  }, [flippedIds])

  return (
    <div className="grid grid-cols-4 gap-4">
      {cards.map((card) => (
        <div
          key={card.id}
          onClick={() => handleCardClick(card.id)}
          className=" bg-gradient-to-br from-purple-400 to-indigo-600 w-20 h-20 rounded-lg flex items-center justify-center text-3xl cursor-pointer"
        >
          {card.isFlipped ? card.image : '❓'}
        </div>
      ))}
      <div className="">{cards.length > 0 && cards.every((card) => card.isMatched) && <p>Hai vinto!</p>}</div>
    </div>
  )
}
