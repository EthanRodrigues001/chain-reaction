
import { useNavigate } from 'react-router-dom'
import './CreateRoom.css'

function CreateRoom() {
  const navigate = useNavigate()

  return (
    <div className="room-page">
      <nav className="room-navbar">
        <h2>CHAIN REACTION<span>.</span></h2>
        <button onClick={() => navigate('/game-mode')}>← Back</button>
      </nav>

      <main className="room-content">
        <span className="eyebrow">ONLINE MULTIPLAYER</span>
        <h1>Play with a Friend</h1>
        <p>Create a room or join your friend's room using a code.</p>

        <div className="room-cards">
          <div className="room-card">
            <div className="room-icon">＋</div>
            <h2>Create a Room</h2>
            <p>Start a new game and invite your friend.</p>
            <button onClick={() => navigate('/waiting-room')}>
              Create Room →
            </button>
          </div>

          <div className="room-card">
            <div className="room-icon">↗</div>
            <h2>Join a Room</h2>
            <p>Have a room code? Enter it to join your friend.</p>
            <input type="text" placeholder="Enter room code" />
            <button onClick={() => navigate('/waiting-room')}>
              Join Room →
            </button>
          </div>
        </div>
      </main>
    </div>
  )
}

export default CreateRoom
