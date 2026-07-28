import { useEffect, useRef, useState } from 'react'
import styles from './Hero.module.css'

const PHRASES = [
  'Cyber Security Student',
  'Penetration Tester',
  'CTF Player',
  'Ethical Hacker',
  'Bug Hunter',
]

const STATS = [
  { count: 5, label: 'CTF' },
  { count: 4, label: 'Projects' },
  { count: 11, label: 'Certs' },
]

function useTyping(phrases) {
  const [text, setText] = useState('')
  useEffect(() => {
    let phraseIdx = 0, charIdx = 0, deleting = false, timer
    const tick = () => {
      const current = phrases[phraseIdx]
      if (!deleting) {
        setText(current.slice(0, ++charIdx))
        if (charIdx === current.length) { timer = setTimeout(() => { deleting = true; tick() }, 2000); return }
      } else {
        setText(current.slice(0, --charIdx))
        if (charIdx === 0) { deleting = false; phraseIdx = (phraseIdx + 1) % phrases.length }
      }
      timer = setTimeout(tick, deleting ? 40 : 80)
    }
    timer = setTimeout(tick, 600)
    return () => clearTimeout(timer)
  }, [phrases])
  return text
}

function useCounter(target, delay = 0) {
  const [val, setVal] = useState(0)
  useEffect(() => {
    const t = setTimeout(() => {
      let current = 0
      const step = target / 40
      const id = setInterval(() => {
        current = Math.min(current + step, target)
        setVal(Math.floor(current))
        if (current >= target) clearInterval(id)
      }, 40)
      return () => clearInterval(id)
    }, delay)
    return () => clearTimeout(t)
  }, [target, delay])
  return val
}

function StatItem({ count, label, delay }) {
  const val = useCounter(count, delay)
  return (
    <div className={styles.statItem}>
      <span className={styles.statNum}>{val}</span>
      <span className={styles.statLabel}>{label}</span>
    </div>
  )
}

export default function Hero() {
  const avatarRef = useRef(null)
  const typing = useTyping(PHRASES)

  // Mouse parallax on avatar
  useEffect(() => {
    const onMove = (e) => {
      if (!avatarRef.current) return
      const rect = avatarRef.current.getBoundingClientRect()
      const cx = rect.left + rect.width / 2
      const cy = rect.top + rect.height / 2
      const dx = (e.clientX - cx) / window.innerWidth
      const dy = (e.clientY - cy) / window.innerHeight
      avatarRef.current.style.transform = `translate(${dx * 14}px, ${dy * 10}px)`
    }
    window.addEventListener('mousemove', onMove)
    return () => window.removeEventListener('mousemove', onMove)
  }, [])

  return (
    <section id="hero" className={styles.hero}>
      <div className={styles.gridOverlay} />

      {/* ---- LEFT CONTENT ---- */}
      <div className={styles.content}>
        <div className={styles.tag}>
          <span className={styles.arrow}>&gt;</span> CODE NAME: UrllenBlack
          <span className={styles.cursor}>█</span>
        </div>

        <h1 className={styles.name} data-text="THANAKORN KASAIKLANG">THANAKORN KASAIKLANG</h1>

        <div className={styles.titleWrap}>
          <span className={styles.prefix}>$ </span>
          <span className={styles.typing}>{typing}</span>
          <span className={styles.caret} />
        </div>

        <p className={styles.desc}>
          Computer Science student at Bangkok University, specializing in Data Science and Cybersecurity.
          Dedicated to threat assessment and vulnerability management, combining data analytics with security practices to solve real-world challenges.
        </p>

        <div className={styles.btns}>
          <a href="#projects" className="btn btn-primary">▶ VIEW MISSIONS</a>
          <a href="#contact"  className="btn btn-outline">🔓 CONNECT</a>
        </div>

        <div className={styles.stats}>
          {STATS.map((s, i) => (
            <div key={s.label} className={styles.statGroup}>
              <StatItem count={s.count} label={s.label} delay={i * 200} />
              {i < STATS.length - 1 && <span className={styles.divider}>|</span>}
            </div>
          ))}
        </div>
      </div>

      {/* ---- RIGHT AVATAR ---- */}
      <div className={styles.avatarWrap} ref={avatarRef}>
        <div className={`${styles.ring} ${styles.ring1}`} />
        <div className={`${styles.ring} ${styles.ring2}`} />
        <div className={`${styles.ring} ${styles.ring3}`} />
        <div className={styles.hexFrame}>
          <img src="/avatar.jpg" alt="Cyber Security Student Avatar" className={styles.avatar} />
        </div>
        <div className={`${styles.hud} ${styles.hudTL}`}>SYS: ACTIVE</div>
        <div className={`${styles.hud} ${styles.hudTR}`}>LVL: 42</div>
        <div className={`${styles.hud} ${styles.hudBL}`}>RANK: ELITE</div>
        <div className={`${styles.hud} ${styles.hudBR}`}>HP: ████████</div>
      </div>
    </section>
  )
}
