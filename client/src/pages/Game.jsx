
import { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import './Game.css'

function Game() {
  const navigate = useNavigate()

  const [cells, setCells] = useState(Array(25).fill(null))
  const [currentPlayer, setCurrentPlayer] = useState(0)

  const handleCellClick = (index) => {
    if (cells[index] !== null) return

    const updatedCells = [...cells]
    updatedCells[index] = currentPlayer

    setCells(updatedCells)
    setCurrentPlayer(currentPlayer === 0 ? 1 : 0)
  }

  const restartGame = () => {
    setCells(Array(25).fill(null))
    setCurrentPlayer(0)
  }

  const player1Count = cells.filter(cell => cell === 0).length
  const player2Count = cells.filter(cell => cell === 1).length

  return (
    <div className="game-page">
      <nav className="game-navbar">
        <h2>CHAIN REACTION<span>.</span></h2>
        <button onClick={() => navigate('/')}>Exit Game</button>
      </nav>

      <main className="game-content">
        <div className="game-heading">
          <span className="eyebrow">MATCH IN PROGRESS</span>
          <h1>Chain Reaction</h1>
          <p>Expand your territory. Outsmart your opponent.</p>
        </div>

        <div className="game-layout">
          <div className="game-board">
            {cells.map((cell, index) => (
              <button
                className="game-cell"
                key={index}
                onClick={() => handleCellClick(index)}
              >
                {cell !== null && (
                  <span className={`game-orb ${cell === 0 ? 'teal-orb' : 'coral-orb'}`}></span>
                )}
              </button>
            ))}
          </div>

          <div className="game-sidebar">
            <div className="player-panel">
              <span className="player-dot teal-dot"></span>
              <div>
                <strong>Player 1</strong>
                <p>{player1Count} Orbs</p>
              </div>
            </div>

            <div className="turn-panel">
              <span className="eyebrow">CURRENT TURN</span>
              <h2>{currentPlayer === 0 ? 'Player 1' : 'Player 2'}</h2>
              <p>Make your move!</p>
            </div>

            <div className="player-panel">
              <span className="player-dot coral-dot"></span>
              <div>
                <strong>Player 2</strong>
                <p>{player2Count} Orbs</p>
              </div>
            </div>

            <button className="restart-button" onClick={restartGame}>
              Restart Game
            </button>
          </div>
        </div>
      </main>
    </div>
  )
}

export default Game
