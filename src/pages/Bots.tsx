import { useNavigate } from 'react-router-dom'
import { motion } from 'framer-motion'
import { ArrowLeft, Settings } from 'lucide-react'
import './Bots.css'

interface Bot {
  id: string
  name: string
  version: string
  type: 'SELF' | 'PUBLIC'
  capabilities: string[]
  status: 'ONLINE' | 'OFFLINE' | 'MAINTENANCE'
}

const bots: Bot[] = [
  {
    id: '1',
    name: 'DZ-DISCORD-AI-MODERATION',
    version: 'v0.1 alpha',
    type: 'SELF',
    capabilities: [
      'Mod tools',
      'Auto-Moderation',
      'Uses Gemini api for now'
    ],
    status: 'ONLINE'
  },
  {
    id: '2',
    name: 'DZ-MUSIC-BOT',
    version: 'v2.3.1',
    type: 'SELF',
    capabilities: [
      'YouTube playback',
      'Spotify integration',
      'Queue management',
      'Audio filters'
    ],
    status: 'ONLINE'
  },
  {
    id: '3',
    name: 'DZ-UTILITY-BOT',
    version: 'v1.5.0',
    type: 'SELF',
    capabilities: [
      'Server stats',
      'Role management',
      'Custom commands',
      'Logging system'
    ],
    status: 'MAINTENANCE'
  }
]

export default function Bots() {
  const navigate = useNavigate()

  const getStatusColor = (status: Bot['status']) => {
    switch (status) {
      case 'ONLINE': return 'var(--accent-green-bright)'
      case 'OFFLINE': return 'var(--text-muted)'
      case 'MAINTENANCE': return 'var(--accent-yellow)'
      default: return 'var(--text-muted)'
    }
  }

  return (
    <motion.div 
      className="bots-page section-page"
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
    >
      {/* Top Bar */}
      <div className="top-bar">
        <button className="back-button" onClick={() => navigate('/home')}>
          <ArrowLeft size={16} />
          <span>BACK_TO_HOME</span>
        </button>
        <div className="status-indicator">
          <span className="status-bars">||</span>
          <span>ONLINE</span>
        </div>
      </div>

      {/* Header */}
      <header className="section-header">
        <h1 className="section-title">
          <span className="title-prefix">&gt;_</span> /USR/BIN/AUTOMATION
        </h1>
      </header>

      {/* Bots Grid */}
      <div className="bots-container">
        {bots.map((bot, index) => (
          <motion.div
            key={bot.id}
            className="bot-card bracket-card"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: index * 0.1 }}
          >
            <div className="bot-header">
              <div className="bot-icon">
                <Settings size={18} />
              </div>
              <div className="bot-title-group">
                <h3 className="bot-name">{bot.name}</h3>
                <span className="bot-version">{bot.version}</span>
              </div>
              <a href="#" className="view-source">[ VIEW_SOURCE ]</a>
            </div>

            <div className="bot-status">
              <span 
                className="status-dot-small" 
                style={{ background: getStatusColor(bot.status) }}
              ></span>
              <span className="status-type">{bot.type}</span>
            </div>

            <div className="bot-capabilities">
              <span className="capabilities-label">// capabilities list initialized...</span>
              <ul className="capabilities-list">
                {bot.capabilities.map((cap, i) => (
                  <li key={i} className="capability-item">
                    <span className="arrow">→</span> {cap}
                  </li>
                ))}
              </ul>
            </div>
          </motion.div>
        ))}
      </div>

      {/* Terminal Prompt */}
      <div className="terminal-footer">
        <span className="prompt-user">dz@deadzone</span>
        <span className="prompt-separator">:</span>
        <span className="prompt-path">~/bots</span>
        <span className="prompt-symbol">$</span>
        <span className="cursor-blink">█</span>
      </div>

      {/* Footer */}
      <footer className="page-footer">
        <span className="footer-text">DEADZONE-0 PORTFOLIO</span>
      </footer>
    </motion.div>
  )
}
