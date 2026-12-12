
import { useNavigate } from 'react-router-dom'
import './Game.css'

function Game() {
  const navigate = useNavigate()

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
            {Array.from({ length: 25 }, (_, index) => (
              <button className="game-cell" key={index}>
                { [6, 12, 18].includes(index) && (
                  <span className="game-orb teal-orb"></span>
                )}
                { [8, 16].includes(index) && (
                  <span className="game-orb coral-orb"></span>
                )}
              </button>
            ))}
          </div>

          <div className="game-sidebar">
            <div className="player-panel">
              <span className="player-dot teal-dot"></span>
              <div>
                <strong>Player 1</strong>
                <p>2 Orbs</p>
              </div>
            </div>

            <div className="turn-panel">
              <span className="eyebrow">CURRENT TURN</span>
              <h2>Player 1</h2>
              <p>Make your move!</p>
            </div>

            <div className="player-panel">
              <span className="player-dot coral-dot"></span>
              <div>
                <strong>Player 2</strong>
                <p>2 Orbs</p>
              </div>
            </div>

            <button className="restart-button" onClick={() => window.location.reload()}>
              Restart Game
            </button>
          </div>
        </div>
      </main>
    </div>
  )
}

export default Game
