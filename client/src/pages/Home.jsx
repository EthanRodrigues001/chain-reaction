import { useNavigate } from 'react-router-dom'
import './Home.css'

function Home() {
  const navigate = useNavigate()

  return (
    <div className="home-page">

      {/* Navigation Bar */}
      <nav className="navbar">
        <h2 className="logo">CHAIN REACTION<span>.</span></h2>

        <div className="nav-links">
          <a href="#how-to-play">How to Play</a>
          <a href="#about">About</a>
        </div>
      </nav>

      {/* Hero Section */}
      <main className="hero-section">

        <div className="hero-content">
          <span className="eyebrow">STRATEGY • LOGIC • FUN</span>

          <h1>
            Think ahead.<br />
            <span>Create a chain reaction.</span>
          </h1>

          <p>
            One move can change everything.
            Plan your strategy, expand your territory,
            and outsmart your opponent.
          </p>

          <button
           className="play-button"
           onClick={() => navigate('/game-mode')}
          >
           Play Now <span>→</span>
          </button>

          <div className="game-info">
            <span>2 Game Modes</span>
            <span>•</span>
            <span>Endless Strategy</span>
          </div>
        </div>

        {/* Decorative Game Board Preview */}
        <div className="hero-board">
          <div className="board-preview">
            {Array.from({ length: 25 }, (_, index) => (
              <div className="preview-cell" key={index}>
                {[6, 12, 18].includes(index) && (
                  <div className="orb teal-orb"></div>
                )}

                {[8, 16].includes(index) && (
                  <div className="orb coral-orb"></div>
                )}
              </div>
            ))}
          </div>
          <span className="board-caption">
            EVERY MOVE MATTERS
          </span>
        </div>

      </main>

      {/* Bottom Information */}
      <section className="home-footer" id="about">
        <p>Simple rules. Strategic possibilities.</p>
        <p>CHAIN REACTION © 2026</p>
      </section>

    </div>
  )
}

export default Home
