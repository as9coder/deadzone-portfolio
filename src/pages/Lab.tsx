import { useNavigate } from 'react-router-dom'
import { motion } from 'framer-motion'
import { ArrowLeft, Beaker, Code, Cpu, Database } from 'lucide-react'
import './Lab.css'

interface Experiment {
  id: string
  title: string
  description: string
  status: 'ACTIVE' | 'COMPLETED' | 'PAUSED' | 'ARCHIVED'
  progress: number
  tags: string[]
  icon: typeof Beaker
}

const experiments: Experiment[] = [
  {
    id: '1',
    title: 'NEURAL_NET_SCRATCH',
    description: 'Building a neural network library from ground up using only NumPy to understand deep learning fundamentals.',
    status: 'ACTIVE',
    progress: 65,
    tags: ['PYTHON', 'NUMPY', 'ML'],
    icon: Cpu
  },
  {
    id: '2',
    title: 'CUSTOM_SHELL',
    description: 'A Unix-like shell with custom scripting language, job control, and plugin system.',
    status: 'COMPLETED',
    progress: 100,
    tags: ['C', 'POSIX', 'SYSTEMS'],
    icon: Code
  },
  {
    id: '3',
    title: 'MINI_DATABASE',
    description: 'Implementing a simple database engine with B-tree indexing and basic SQL parsing.',
    status: 'ACTIVE',
    progress: 40,
    tags: ['RUST', 'B-TREE', 'SQL'],
    icon: Database
  },
  {
    id: '4',
    title: 'WEBGL_RENDERER',
    description: 'Software 3D renderer with rasterization, shading models, and basic ray tracing.',
    status: 'PAUSED',
    progress: 55,
    tags: ['TYPESCRIPT', 'WEBGL', 'GRAPHICS'],
    icon: Beaker
  }
]

export default function Lab() {
  const navigate = useNavigate()

  const getStatusColor = (status: Experiment['status']) => {
    switch (status) {
      case 'ACTIVE': return 'var(--accent-green-bright)'
      case 'COMPLETED': return 'var(--accent-yellow)'
      case 'PAUSED': return 'var(--accent-orange)'
      case 'ARCHIVED': return 'var(--text-muted)'
      default: return 'var(--text-muted)'
    }
  }

  return (
    <motion.div 
      className="lab-page section-page"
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
          <Beaker size={20} strokeWidth={1.5} />
        </div>
        <h1 className="section-title">EXPERIMENTS</h1>
        <p className="section-subtitle">Research & development projects.</p>
      </header>

      {/* Experiments Grid */}
      <div className="lab-container">
        <div className="experiments-grid">
          {experiments.map((exp, index) => (
            <motion.div
              key={exp.id}
              className="experiment-card bracket-card"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: index * 0.1 }}
            >
              <div className="exp-header">
                <div className="exp-icon">
                  <exp.icon size={18} strokeWidth={1.5} />
                </div>
                <div 
                  className="exp-status"
                  style={{ color: getStatusColor(exp.status) }}
                >
                  <span className="status-dot" style={{ background: getStatusColor(exp.status) }}></span>
                  {exp.status}
                </div>
              </div>

              <h3 className="exp-title">{exp.title}</h3>
              <p className="exp-description">{exp.description}</p>

              <div className="exp-progress">
                <div className="progress-header">
                  <span className="progress-label">PROGRESS</span>
                  <span className="progress-value">{exp.progress}%</span>
                </div>
                <div className="progress-bar">
                  <div 
                    className="progress-fill" 
                    style={{ width: `${exp.progress}%` }}
                  ></div>
                </div>
              </div>

              <div className="exp-tags">
                {exp.tags.map((tag, i) => (
                  <span key={i} className="tag">{tag}</span>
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
