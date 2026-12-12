
import { useNavigate } from 'react-router-dom'
import './WaitingRoom.css'

function WaitingRoom() {
  const navigate = useNavigate()

  return (
    <div className="waiting-page">
      <nav className="waiting-navbar">
        <h2>CHAIN REACTION<span>.</span></h2>
        <button onClick={() => navigate('/create-room')}>← Back</button>
      </nav>

      <main className="waiting-content">
        <span className="eyebrow">ONLINE MULTIPLAYER</span>
        <h1>Your game room</h1>
        <p>Share your room code with a friend to start playing.</p>

        <div className="waiting-card">
          <h3>ROOM CODE</h3>
          <div className="room-code">------</div>
          <p className="waiting-note">
            Your room code will appear here once the server is connected.
          </p>

          <div className="player-status">
            <div className="player-avatar">P1</div>
            <div>
              <strong>Player 1</strong>
              <p>Room creator</p>
            </div>
            <span className="online-status">Ready</span>
          </div>

          <div className="player-status">
            <div className="player-avatar second">P2</div>
            <div>
              <strong>Player 2</strong>
              <p>Waiting for opponent</p>
            </div>
            <span className="waiting-status">Waiting...</span>
          </div>

          <button className="waiting-button" disabled>
            Waiting for opponent...
          </button>
        </div>
      </main>
    </div>
  )
}

export default WaitingRoom
