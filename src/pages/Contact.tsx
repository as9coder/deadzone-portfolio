import { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { motion } from 'framer-motion'
import { ArrowLeft, Copy, Check } from 'lucide-react'
import './Contact.css'

interface ContactMethod {
  id: string
  icon: string
  label: string
  value: string
  status?: string
  statusColor?: string
}

const contactMethods: ContactMethod[] = [
  {
    id: 'discord',
    icon: '🎮',
    label: 'DISCORD SIGNAL',
    value: 'Dead_Zone_68',
    status: 'STATUS: ONLINE',
    statusColor: 'var(--accent-green-bright)'
  },
  {
    id: 'email',
    icon: '✉️',
    label: 'ELECTRONIC MAIL',
    value: 'riyalkrypton@gmail.com',
    status: 'RESPONSE TIME: ~24H (NEVER)',
    statusColor: 'var(--accent-yellow)'
  }
]

export default function Contact() {
  const navigate = useNavigate()
  const [copiedId, setCopiedId] = useState<string | null>(null)

  const copyToClipboard = async (id: string, value: string) => {
    try {
      await navigator.clipboard.writeText(value)
      setCopiedId(id)
      setTimeout(() => setCopiedId(null), 2000)
    } catch (err) {
      console.error('Failed to copy:', err)
    }
  }

  return (
    <motion.div 
      className="contact-page section-page"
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
      <header className="section-header contact-header">
        <h1 className="section-title">
          <span className="title-prefix">&gt;_</span> CONTACT ME
        </h1>
        <div className="title-underline"></div>
        <p className="section-subtitle">Ways to contact</p>
      </header>

      {/* Decorative Circle */}
      <div className="decorative-circle"></div>

      {/* Contact Cards */}
      <div className="contact-container">
        <div className="contact-grid">
          {contactMethods.map((method, index) => (
            <motion.div
              key={method.id}
              className="contact-card bracket-card"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: index * 0.1 }}
            >
              <button 
                className="copy-btn"
                onClick={() => copyToClipboard(method.id, method.value)}
              >
                {copiedId === method.id ? (
                  <Check size={16} />
                ) : (
                  <Copy size={16} />
                )}
              </button>

              <div className="contact-icon">
                <span className="icon-emoji">{method.icon}</span>
              </div>

              <div className="contact-info">
                <span className="contact-label">{method.label}</span>
                <span className="contact-value">{method.value}</span>
                {method.status && (
                  <span 
                    className="contact-status"
                    style={{ color: method.statusColor }}
                  >
                    <span 
                      className="status-dot-small" 
                      style={{ background: method.statusColor }}
                    ></span>
                    {method.status}
                  </span>
                )}
              </div>
            </motion.div>
          ))}
        </div>

        <p className="copy-hint">CLICK_TO_COPY_TO_CLIPBOARD</p>
      </div>

      {/* Footer */}
      <footer className="page-footer">
        <span className="footer-text">DEADZONE-0 PORTFOLIO</span>
      </footer>
    </motion.div>
  )
}
