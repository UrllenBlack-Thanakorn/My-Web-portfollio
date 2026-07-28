import { useState, useEffect } from 'react'
import styles from './PreviousActivity.module.css'

const ACTIVITIES = [
  {
    id: 1,
    img: '/Previous_Activity/BU Mini CTF2026.jpeg',
    title: 'BU Mini CTF 2026'
  },
  {
    id: 2,
    img: '/Previous_Activity/BU Open House 2024 BUITI_STAFF.png',
    title: 'BU Open House 2024 - Staff'
  },
  {
    id: 3,
    img: '/Previous_Activity/Bu Cyber For Tress Joined.jpeg',
    title: 'BU Cyber Fortress'
  },
  {
    id: 4,
    img: '/Previous_Activity/RTARF Cyber Warrior Contest 2026.png',
    title: 'RTARF Cyber Warrior Contest 2026'
  }
]

export default function PreviousActivity() {
  const [current, setCurrent] = useState(0)

  useEffect(() => {
    const timer = setInterval(() => {
      setCurrent((prev) => (prev + 1) % ACTIVITIES.length)
    }, 4500)
    return () => clearInterval(timer)
  }, [])

  return (
    <section id="activities" className={styles.section}>
      <div className="section-wrapper">
        <div className="section-header">
          <div className="section-tag">// HISTORICAL ACTIVITIES</div>
          <h2 className="section-title">PREVIOUS <span className="neon">ACTIVITIES</span></h2>
        </div>

        <div className={styles.sliderContainer}>
          {ACTIVITIES.map((act, idx) => (
            <div
              key={act.id}
              className={`${styles.slide} ${idx === current ? styles.active : ''}`}
            >
              <div className={styles.imageWrap}>
                <img src={act.img} alt={act.title} className={styles.image} />
              </div>
              <div className={styles.info}>
                <h3 className={styles.title}>{act.title}</h3>
              </div>
            </div>
          ))}

          {/* Dots Indicator */}
          <div className={styles.dots}>
            {ACTIVITIES.map((_, idx) => (
              <button
                key={idx}
                onClick={() => setCurrent(idx)}
                className={`${styles.dot} ${idx === current ? styles.activeDot : ''}`}
                aria-label={`Go to slide ${idx + 1}`}
              />
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}
