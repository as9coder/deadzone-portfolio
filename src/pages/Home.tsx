import { useNavigate } from 'react-router-dom'
import { motion } from 'framer-motion'
import { Code, Bot, Cpu, FlaskConical, Mail, ChevronRight } from 'lucide-react'
import './Home.css'

const sections = [
  {
    id: 'projects',
    title: 'WEB_MODULES',
    description: 'Deployed production units & concepts.',
    icon: Code,
    route: '/projects'
  },
  {
    id: 'bots',
    title: 'AUTOMATION',
    description: 'Discord bots & automation scripts.',
    icon: Bot,
    route: '/bots'
  },
  {
    id: 'hardware',
    title: 'SYSTEM_CONFIG',
    description: 'Hardware & software environment.',
    icon: Cpu,
    route: '/hardware'
  },
  {
    id: 'lab',
    title: 'EXPERIMENTS',
    description: 'Research & development projects.',
    icon: FlaskConical,
    route: '/lab'
  },
  {
    id: 'contact',
    title: 'CONTACT',
    description: 'Communication channels.',
    icon: Mail,
    route: '/contact'
  }
]

const techStack = [
  'JAVASCRIPT', 'TYPESCRIPT', 'REACT', 'NODE_JS', 'PYTHON', 'HTML5', 'CSS3', 'UNITY', 'POSTGRES', 'MONGODB'
]

export default function Home() {
  const navigate = useNavigate()

  return (
    <motion.div 
      className="home-page"
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
    >
      {/* Status Bar */}
      <div className="top-bar home-top-bar">
        <div className="status-left">
          <span className="logo-text">&lt;DZ/&gt;</span>
        </div>
        <div className="status-indicator">
          <span className="status-bars">|||</span>
          <span>ONLINE</span>
        </div>
      </div>

      <div className="home-content">
        {/* Hero Section */}
        <motion.section 
          className="hero-section"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.2 }}
        >
          <div className="hero-left">
            <div className="hero-label">OVERVIEW</div>
            <span className="status-badge">● OPEN TO WORK</span>
            <h1 className="hero-title">DeadZone</h1>
            <p className="hero-description">
              Solo developer architecting digital void — 
              high-performance <span className="highlight">web applications</span>, automation 
              with <span className="highlight">bots</span>, and experiment with <span className="highlight">code</span>.
            </p>
            <div className="tech-stack">
              <span className="stack-label">// TECH STACK</span>
              <div className="stack-list">
                {techStack.map((tech, i) => (
                  <span key={i} className="tech-item">{tech}</span>
                ))}
              </div>
            </div>
          </div>
        </motion.section>

        {/* Navigation Sections */}
        <section className="nav-sections">
          {sections.map((section, index) => (
            <motion.div
              key={section.id}
              className="nav-card"
              onClick={() => navigate(section.route)}
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: 0.3 + index * 0.1 }}
              whileHover={{ x: 10 }}
            >
              <div className="nav-card-icon">
                <section.icon size={20} strokeWidth={1.5} />
              </div>
              <div className="nav-card-content">
                <h3 className="nav-card-title">{section.title}</h3>
                <p className="nav-card-desc">{section.description}</p>
              </div>
              <ChevronRight className="nav-card-arrow" size={20} />
            </motion.div>
          ))}
        </section>
      </div>

      {/* Footer */}
      <footer className="home-footer">
        <span className="footer-text">DEADZONE-0 PORTFOLIO</span>
      </footer>

      {/* Background Elements */}
      <div className="bg-grid"></div>
      <div className="bg-gradient"></div>
    </motion.div>
  )
}
