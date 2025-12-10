import { useNavigate } from 'react-router-dom'
import { motion } from 'framer-motion'
import { ArrowLeft, Github, ExternalLink } from 'lucide-react'
import './Projects.css'

interface Project {
  id: string
  number: string
  title: string
  description: string
  tags: string[]
  status: 'DEPLOYED' | 'IN_DEV' | 'ARCHIVED'
  github?: string
  live?: string
  caseStudy?: string
}

const projects: Project[] = [
  {
    id: '1',
    number: '01',
    title: 'DEADZONE_PORTFOLIO',
    description: 'My personal portfolio built with React and Framer Motion. Features a custom glassmorphism UI and terminal aesthetics.',
    tags: ['REACT', 'TYPESCRIPT', 'TAILWIND'],
    status: 'DEPLOYED',
    github: 'https://github.com',
    live: 'https://example.com',
    caseStudy: '#'
  },
  {
    id: '2',
    number: '02',
    title: 'NEXUS_DASHBOARD',
    description: 'A modern admin dashboard with real-time analytics, user management, and customizable widgets.',
    tags: ['NEXT.JS', 'PRISMA', 'POSTGRESQL'],
    status: 'IN_DEV'
  },
  {
    id: '3',
    number: '03',
    title: 'VOID_ENGINE',
    description: 'A lightweight game engine built from scratch using WebGL. Supports 2D/3D rendering and physics.',
    tags: ['WEBGL', 'TYPESCRIPT', 'WASM'],
    status: 'IN_DEV'
  },
  {
    id: '4',
    number: '04',
    title: 'CRYPTO_TRACKER',
    description: 'Real-time cryptocurrency portfolio tracker with price alerts and market analysis tools.',
    tags: ['REACT', 'NODE.JS', 'WEBSOCKET'],
    status: 'DEPLOYED',
    github: 'https://github.com',
    live: 'https://example.com'
  }
]

export default function Projects() {
  const navigate = useNavigate()

  return (
    <motion.div 
      className="projects-page section-page"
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
        <h1 className="section-title">WEB_MODULES</h1>
        <p className="section-subtitle">Deployed production units & concepts.</p>
      </header>

      {/* Projects List */}
      <div className="projects-container">
        {projects.map((project, index) => (
          <motion.article
            key={project.id}
            className="project-card"
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: index * 0.1 }}
          >
            <div className="project-number">{project.number}</div>
            
            <div className="project-preview">
              <div className="preview-placeholder">
                <span className="preview-text">[PREVIEW]</span>
              </div>
            </div>

            <div className="project-content">
              <div className="project-header">
                <h2 className="project-title">{project.title}</h2>
                <div className="project-actions">
                  {project.github && (
                    <a href={project.github} className="action-btn" target="_blank" rel="noopener noreferrer">
                      <Github size={18} />
                    </a>
                  )}
                  {project.live && (
                    <a href={project.live} className="action-btn" target="_blank" rel="noopener noreferrer">
                      <ExternalLink size={18} />
                    </a>
                  )}
                </div>
              </div>

              <p className="project-description">{project.description}</p>

              <div className="project-footer">
                <div className="project-tags">
                  {project.tags.map((tag, i) => (
                    <span key={i} className="tag">{tag}</span>
                  ))}
                </div>
                <div className="project-meta">
                  <span className={`status status-${project.status.toLowerCase().replace('_', '-')}`}>
                    STATUS: {project.status}
                  </span>
                  {project.caseStudy && (
                    <a href={project.caseStudy} className="case-study-link">
                      VIEW_CASE_STUDY →
                    </a>
                  )}
                </div>
              </div>
            </div>
          </motion.article>
        ))}
      </div>

      {/* Footer */}
      <footer className="page-footer">
        <span className="footer-text">DEADZONE-0 PORTFOLIO</span>
      </footer>
    </motion.div>
  )
}
