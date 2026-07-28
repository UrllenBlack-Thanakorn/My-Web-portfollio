import { useEffect, useState } from 'react'
import styles from './BootScreen.module.css'

const BOOT_MESSAGES = [
  'INITIALIZING SECURE CONNECTION...',
  'LOADING ENCRYPTION MODULES...',
  'BYPASSING FIREWALL PROTOCOLS...',
  'ESTABLISHING SECURE TUNNEL...',
  'DECRYPTING PORTFOLIO DATA...',
  'ACCESS GRANTED — WELCOME BACK',
]

export default function BootScreen({ onComplete }) {
  const [progress, setProgress] = useState(0)
  const [message, setMessage] = useState(BOOT_MESSAGES[0])

  useEffect(() => {
    let current = 0
    const interval = setInterval(() => {
      current += Math.random() * 18 + 5
      if (current >= 100) {
        current = 100
        clearInterval(interval)
        setMessage(BOOT_MESSAGES[BOOT_MESSAGES.length - 1])
        setTimeout(onComplete, 700)
      } else {
        const idx = Math.floor((current / 100) * (BOOT_MESSAGES.length - 1))
        setMessage(BOOT_MESSAGES[Math.min(idx, BOOT_MESSAGES.length - 2)])
      }
      setProgress(current)
    }, 80)
    return () => clearInterval(interval)
  }, [onComplete])

  return (
    <div className={styles.boot}>
      <div className={styles.content}>
        <div className={styles.logo}>EclipseHorizon Member</div>
        <div className={styles.barWrap}>
          <div className={styles.bar} style={{ width: `${progress}%` }} />
        </div>
        <div className={`${styles.msg} ${progress >= 100 ? styles.granted : ''}`}>
          {message}
        </div>
        <div className={styles.pct}>{Math.floor(progress)}%</div>
      </div>
    </div>
  )
}
