import { useNavigate } from 'react-router-dom'
import { motion } from 'framer-motion'
import { ArrowLeft, Monitor, Keyboard, Code } from 'lucide-react'
import './Hardware.css'

interface SpecItem {
  label: string
  value: string
}

interface SystemCard {
  id: string
  title: string
  icon: typeof Monitor
  specs: SpecItem[]
}

const systemConfig: SystemCard[] = [
  {
    id: 'workstation',
    title: 'Workstation',
    icon: Monitor,
    specs: [
      { label: 'CPU', value: 'Intel Core i7-10700K' },
      { label: 'GPU', value: 'NVIDIA RTX 4070' },
      { label: 'RAM', value: '16GB' },
      { label: 'OS', value: 'Arch Linux / Windows 11' }
    ]
  },
  {
    id: 'peripherals',
    title: 'Peripherals',
    icon: Keyboard,
    specs: [
      { label: 'KEYBOARD', value: 'EVOFOX Fireblade' },
      { label: 'MOUSE', value: 'Logitech G102' },
      { label: 'MONITOR', value: 'idc' }
    ]
  },
  {
    id: 'dev-environment',
    title: 'Dev Environment',
    icon: Code,
    specs: [
      { label: 'EDITOR', value: 'VS Code' },
      { label: 'TERMINAL', value: 'Alacritty + Tmux' },
      { label: 'SHELL', value: 'ZSH + Oh My Zsh' }
    ]
  }
]

export default function Hardware() {
  const navigate = useNavigate()

  return (
    <motion.div 
      className="hardware-page section-page"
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
        <div className="section-icon">
          <div className="icon-circle"></div>
        </div>
        <h1 className="section-title">SYSTEM_CONFIG</h1>
        <p className="section-subtitle">Hardware & Software Environment.</p>
        
        <div className="config-meta">
          <div className="meta-item">
            <span className="meta-label">CONFIG_VER:</span>
            <span className="meta-value">2025.1</span>
          </div>
          <div className="meta-item">
            <span className="meta-label">STATUS:</span>
            <span className="meta-value status-optimized">OPTIMIZED</span>
          </div>
        </div>
      </header>

      {/* System Cards */}
      <div className="hardware-container">
        <div className="cards-grid three-cols">
          {systemConfig.map((card, index) => (
            <motion.div
              key={card.id}
              className="system-card bracket-card"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: index * 0.1 }}
            >
              <div className="card-header">
                <div className="card-icon">
                  <card.icon size={20} strokeWidth={1.5} />
                </div>
                <h3 className="card-title">{card.title}</h3>
              </div>

              <div className="specs-list">
                {card.specs.map((spec, i) => (
                  <div key={i} className="spec-item">
                    <span className="spec-label">{spec.label}</span>
                    <span className="spec-value">{spec.value}</span>
                  </div>
                ))}
              </div>
            </motion.div>
          ))}
        </div>
      </div>

      {/* Footer */}
      <footer className="page-footer">
        <span className="footer-text">DEADZONE-0 PORTFOLIO</span>
      </footer>
    </motion.div>
  )
}
