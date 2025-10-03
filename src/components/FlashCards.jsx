import { useState } from 'react'
import './FlashCards.css'

const FlashCards = () => {
    const cardSet = {
        title: "Basic Knowledge",
        description: "Test your knowledge with these fun facts!",
        cards: [
            {
                id: 1,
                question: "What is the capital of France?",
                answer: "Paris"
            },
            {
                id: 2,
                question: "How many planets are in our solar system?",
                answer: "8"
            },
            {
                id: 3,
                question: "What is the largest mammal in the world?",
                answer: "Blue Whale"
            },
            {
                id: 4,
                question: "What year was JavaScript created?",
                answer: "1995"
            },
            {
                id: 5,
                question: "What is the chemical symbol for gold?",
                answer: "Au"
            },
            {
                id: 6,
                question: "What does www stand for in a website address?",
                answer: "World Wide Web"
            },
            {
                id: 7,
                question: "How many hearts does an octopus have?",
                answer: "Three"
            },
            {
                id: 8,
                question: "Who was the 1st president of the United States?",
                answer: "George Washignton"
            },
            {
                id: 9,
                question: "Who is the director for the movie Interstellar?",
                answer: "Christopher Nolan"
            },
            {
                id: 10,
                question: "What city is known as 'The Eternal City' ?",
                answer: "Rome"
            }
        ]
    }

    const [currentCardIndex, setCurrentCardIndex] = useState(0)
    const [isFlipped, setIsFlipped] = useState(false)
    const [usedIndices, setUsedIndices] = useState([0])

    const currentCard = cardSet.cards[currentCardIndex]

    const handleCardClick = () => {
        setIsFlipped(!isFlipped)
    }

    const handleNextCard = () => {
        setIsFlipped(false)
        
        let newIndex
        if (usedIndices.length < cardSet.cards.length) {
            const unusedIndices = cardSet.cards.map((_, index) => index)
                .filter(index => !usedIndices.includes(index))
            
            newIndex = unusedIndices[Math.floor(Math.random() * unusedIndices.length)]
            setUsedIndices([...usedIndices, newIndex])
        } else {
            newIndex = Math.floor(Math.random() * cardSet.cards.length)
            setUsedIndices([newIndex]) 
        }
        
        setCurrentCardIndex(newIndex)
    }

    return (
        <div className="flashcards-container">
            <div className="card-set-info">
                <h2>{cardSet.title}</h2>
                <p>{cardSet.description}</p>
                <div className="card-count">Total Cards: {cardSet.cards.length}</div>
            </div>

            <div className="card-display-area">
                <div 
                    className={`flashcard ${isFlipped ? 'flipped' : ''}`}
                    onClick={handleCardClick}
                >
                    <div className="card-front">
                        <h3>Question</h3>
                        <p>{currentCard.question}</p>
                        <div className="hint">Click to flip</div>
                    </div>
                    <div className="card-back">
                        <h3>Answer</h3>
                        <p>{currentCard.answer}</p>
                        <div className="hint">Click to flip back</div>
                    </div>
                </div>
            </div>

            <div className="card-controls">
                <button onClick={handleNextCard} className="next-button">
                    Next Card
                </button>
                <div className="progress">
                    Card {usedIndices.length} of {cardSet.cards.length} shown
                </div>
            </div>
        </div>
    )
}

export default FlashCards