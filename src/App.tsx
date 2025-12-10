import { BrowserRouter as Router, Routes, Route } from 'react-router-dom'
import { AnimatePresence } from 'framer-motion'
import CustomCursor from './components/CustomCursor'
import InitialScreen from './pages/InitialScreen'
import StartScreen from './pages/StartScreen'
import Home from './pages/Home'
import Projects from './pages/Projects'
import Bots from './pages/Bots'
import Hardware from './pages/Hardware'
import Lab from './pages/Lab'
import Contact from './pages/Contact'
import './styles/App.css'

function App() {
  return (
    <>
      <CustomCursor />
      <Router>
        <AnimatePresence mode="wait">
          <Routes>
            <Route path="/" element={<InitialScreen />} />
            <Route path="/start" element={<StartScreen />} />
            <Route path="/home" element={<Home />} />
            <Route path="/projects" element={<Projects />} />
            <Route path="/bots" element={<Bots />} />
            <Route path="/hardware" element={<Hardware />} />
            <Route path="/lab" element={<Lab />} />
            <Route path="/contact" element={<Contact />} />
          </Routes>
        </AnimatePresence>
      </Router>
    </>
  )
}

export default App
