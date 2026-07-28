import { useState, useCallback } from 'react'
import BootScreen      from './components/BootScreen'
import ParticleCanvas  from './components/ParticleCanvas'
import Navbar          from './components/Navbar'
import Hero            from './components/Hero'
import About           from './components/About'
import Experience      from './components/Experience'
import Skills          from './components/Skills'
import Projects        from './components/Projects'
import CTF             from './components/CTF'
import Certifications  from './components/Certifications'
import Contact         from './components/Contact'
import PreviousActivity from './components/PreviousActivity'
import useScrollReveal from './hooks/useScrollReveal'
import styles          from './App.module.css'

function Footer() {
  return (
    <footer className={styles.footer}>
      <div className={styles.footerLogo}>[UrllenBlack]</div>
      <p className={styles.footerText}>© 2026 Thanakorn Kasaiklang — Securing the Future</p>
      <p className={styles.footerSub}>Built with ☕ + React | All vulnerabilities are simulated</p>
    </footer>
  )
}

export default function App() {
  const [booted, setBooted] = useState(false)
  const handleBootComplete = useCallback(() => setBooted(true), [])

  // Activate scroll reveal AFTER boot (runs once booted state changes)
  useScrollReveal(booted)

  // Cursor glow effect
  const handleMouseMove = (e) => {
    const el = document.getElementById('cursor-glow')
    if (el) { el.style.left = e.clientX + 'px'; el.style.top = e.clientY + 'px' }
  }

  return (
    <div className={styles.app} onMouseMove={handleMouseMove}>
      {/* Background layers */}
      <div className="scanlines" />
      <ParticleCanvas />
      <div id="cursor-glow" className={styles.cursorGlow} />

      {/* Boot Screen */}
      {!booted && <BootScreen onComplete={handleBootComplete} />}

      {/* Main content */}
      {booted && (
        <>
          <Navbar />
          <main>
            <Hero />
            <About />
            <Experience />
            <Skills />
            <Projects />
            <CTF />
            <Certifications />
            <Contact />
            <PreviousActivity />
          </main>
          <Footer />
        </>
      )}
    </div>
  )
}
