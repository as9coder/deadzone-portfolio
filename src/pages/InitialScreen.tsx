import { useEffect, useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { motion } from 'framer-motion'
import './InitialScreen.css'

interface TypedLine {
  type: 'prompt' | 'command' | 'output' | 'success'
  content: string
}

const typingSequence: { type: TypedLine['type']; text: string; delay: number }[] = [
  { type: 'prompt', text: 'dz@deadzone:~$ ', delay: 0 },
  { type: 'command', text: 'whoami', delay: 80 },
  { type: 'output', text: '\nDeadZone - Solo Developer', delay: 30 },
  { type: 'prompt', text: '\ndz@deadzone:~$ ', delay: 300 },
  { type: 'command', text: 'cat about.txt', delay: 80 },
  { type: 'output', text: '\nArchitecting digital void -', delay: 25 },
  { type: 'output', text: '\nHigh-performance web apps,', delay: 25 },
  { type: 'output', text: '\nAutomation bots, and experiments.', delay: 25 },
  { type: 'prompt', text: '\ndz@deadzone:~$ ', delay: 300 },
  { type: 'command', text: './init_portfolio.sh', delay: 80 },
  { type: 'success', text: '\n[SUCCESS] Initializing...', delay: 40 },
  { type: 'success', text: '\n████████████████████ 100%', delay: 30 },
  { type: 'success', text: '\n[READY] Entering the void...', delay: 50 },
]

export default function InitialScreen() {
  const navigate = useNavigate()
  const [displayedText, setDisplayedText] = useState('')
  const [currentIndex, setCurrentIndex] = useState(0)
  const [charIndex, setCharIndex] = useState(0)
  const [isComplete, setIsComplete] = useState(false)

  useEffect(() => {
    if (currentIndex >= typingSequence.length) {
      setIsComplete(true)
      setTimeout(() => {
        navigate('/start')
      }, 1500)
      return
    }

    const currentItem = typingSequence[currentIndex]
    const text = currentItem.text

    if (charIndex < text.length) {
      const timer = setTimeout(() => {
        setDisplayedText(prev => prev + text[charIndex])
        setCharIndex(prev => prev + 1)
      }, currentItem.delay)
      return () => clearTimeout(timer)
    } else {
      const timer = setTimeout(() => {
        setCurrentIndex(prev => prev + 1)
        setCharIndex(0)
      }, 200)
      return () => clearTimeout(timer)
    }
  }, [currentIndex, charIndex, navigate])

  const renderText = () => {
    return displayedText.split('\n').map((line, i) => (
      <div key={i} className="terminal-line">
        {line}
      </div>
    ))
  }

  return (
    <motion.div 
      className="initial-screen"
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
    >
      <div className="terminal-window">
        <div className="terminal-header">
          <div className="terminal-dot red"></div>
          <div className="terminal-dot yellow"></div>
          <div className="terminal-dot green"></div>
          <span className="terminal-title">terminal — zsh</span>
        </div>
        <div className="terminal-body">
          <div className="terminal-content">
            {renderText()}
            {!isComplete && <span className="cursor">█</span>}
          </div>
        </div>
      </div>
      <div className="scan-line"></div>
    </motion.div>
  )
}
