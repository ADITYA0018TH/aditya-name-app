import { useState, useEffect } from 'react'
import './App.css'

function App() {
  const [loaded, setLoaded] = useState(false)
  const [sparkles, setSparkles] = useState([])

  useEffect(() => {
    setLoaded(true)

    // Generate sparkle particles
    const generated = Array.from({ length: 40 }, (_, i) => ({
      id: i,
      left: Math.random() * 100,
      top: Math.random() * 100,
      size: Math.random() * 4 + 1,
      delay: Math.random() * 5,
      duration: Math.random() * 3 + 2,
    }))
    setSparkles(generated)
  }, [])

  const nameLetters = 'Aditya Raj'.split('')

  return (
    <div className="app">
      {/* Animated background orbs */}
      <div className="orb orb-1"></div>
      <div className="orb orb-2"></div>
      <div className="orb orb-3"></div>
      <div className="orb orb-4"></div>

      {/* Sparkle particles */}
      {sparkles.map((s) => (
        <div
          key={s.id}
          className="sparkle"
          style={{
            left: `${s.left}%`,
            top: `${s.top}%`,
            width: `${s.size}px`,
            height: `${s.size}px`,
            animationDelay: `${s.delay}s`,
            animationDuration: `${s.duration}s`,
          }}
        />
      ))}

      {/* Grid overlay */}
      <div className="grid-overlay"></div>

      {/* Main content */}
      <div className={`content ${loaded ? 'loaded' : ''}`}>
        <div className="greeting">✦ Welcome ✦</div>

        <h1 className="name-title">
          {nameLetters.map((letter, i) => (
            <span
              key={i}
              className={`letter ${letter === ' ' ? 'space' : ''}`}
              style={{ animationDelay: `${0.6 + i * 0.08}s` }}
            >
              {letter === ' ' ? '\u00A0' : letter}
            </span>
          ))}
        </h1>

        <div className="glow-line"></div>

        <p className="tagline">
          <span className="tagline-word" style={{ animationDelay: '1.6s' }}>Developer</span>
          <span className="tagline-dot" style={{ animationDelay: '1.9s' }}>◆</span>
          <span className="tagline-word" style={{ animationDelay: '2.0s' }}>Creator</span>
          <span className="tagline-dot" style={{ animationDelay: '2.3s' }}>◆</span>
          <span className="tagline-word" style={{ animationDelay: '2.4s' }}>Innovator</span>
        </p>

        <div className="badge-row">
          <div className="badge" style={{ animationDelay: '2.6s' }}>
            <span className="badge-icon">🚀</span>
            <span>Passionate Coder</span>
          </div>
          <div className="badge" style={{ animationDelay: '2.8s' }}>
            <span className="badge-icon">💡</span>
            <span>Problem Solver</span>
          </div>
          <div className="badge" style={{ animationDelay: '3.0s' }}>
            <span className="badge-icon">⚡</span>
            <span>Tech Enthusiast</span>
          </div>
        </div>
      </div>
    </div>
  )
}

export default App
