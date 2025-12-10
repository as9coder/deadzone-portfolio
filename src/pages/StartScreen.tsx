import { useNavigate } from 'react-router-dom'
import { motion } from 'framer-motion'
import './StartScreen.css'

export default function StartScreen() {
  const navigate = useNavigate()

  return (
    <motion.div 
      className="start-screen"
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
    >
      <div className="start-content">
        <motion.div 
          className="logo-container"
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.2, duration: 0.6 }}
        >
          <h1 className="main-title">DEADZONE-0</h1>
          <p className="subtitle">PORTFOLIO // DEADZONE</p>
        </motion.div>

        <motion.button 
          className="enter-button"
          onClick={() => navigate('/home')}
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.6, duration: 0.4 }}
          whileHover={{ scale: 1.02 }}
          whileTap={{ scale: 0.98 }}
        >
          <span className="button-prefix">&gt;_</span>
          <span className="button-text">ENTER_PORTFOLIO</span>
        </motion.button>
      </div>

      {/* Ambient particles */}
      <div className="particles">
        {[...Array(20)].map((_, i) => (
          <div 
            key={i} 
            className="particle"
            style={{
              left: `${Math.random() * 100}%`,
              animationDelay: `${Math.random() * 5}s`,
              animationDuration: `${10 + Math.random() * 10}s`
            }}
          />
        ))}
      </div>

      {/* Grid overlay */}
      <div className="grid-overlay"></div>
    </motion.div>
  )
}
