import './GameMode.css'

function GameMode() {
  return (
    <div className="mode-page">
      <nav className="mode-navbar">
        <h2>CHAIN REACTION<span>.</span></h2>
        <button className="back-button" onClick={() => window.location.href = '/'}>
          ← Home
        </button>
      </nav>

      <main className="mode-content">
        <span className="eyebrow">CHOOSE YOUR EXPERIENCE</span>
        <h1>How would you like to play?</h1>
        <p>Select a game mode and get ready to think ahead.</p>

        <div className="mode-cards">
          <div className="mode-card">
            <div className="mode-icon">👥</div>
            <h2>Human vs Human</h2>
            <p>Challenge a friend and compete in a strategic battle.</p>
            <button onClick={() => window.location.href = '/create-room'}>
              Play with a Friend →
            </button>
          </div>

          <div className="mode-card">
            <div className="mode-icon">🤖</div>
            <h2>Human vs AI</h2>
            <p>Test your strategy against an intelligent opponent.</p>
            <button onClick={() => window.location.href = '/game'}>
              Play Against AI →
            </button>
          </div>
        </div>
      </main>
    </div>
  )
}

export default GameMode