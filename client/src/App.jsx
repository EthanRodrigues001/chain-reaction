
import { BrowserRouter, Routes, Route } from 'react-router-dom'

import Home from './pages/Home'
import GameMode from './pages/GameMode'
import CreateRoom from './pages/CreateRoom'
import WaitingRoom from './pages/WaitingRoom'
import Game from './pages/Game'

function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/game-mode" element={<GameMode />} />
        <Route path="/create-room" element={<CreateRoom />} />
        <Route path="/waiting-room" element={<WaitingRoom />} />
        <Route path="/game" element={<Game />} />
      </Routes>
    </BrowserRouter>
  )
}

export default App
