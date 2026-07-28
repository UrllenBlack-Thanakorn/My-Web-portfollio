import { useState } from 'react'
import styles from './Contact.module.css'

const LINKS = [
  { id: 'email',    icon: '✉', label: 'thanakorn.urllen@gmail.com',  href: 'mailto:thanakorn.urllen@gmail.com' },
  { id: 'github',   icon: '⌨', label: 'github.com/UrllenBlack-Thanakorn',     href: 'https://github.com/UrllenBlack-Thanakorn/' },
  { id: 'linkedin', icon: '◈', label: 'linkedin.com/in/thanakorn-kasaiklang', href: '#' },
  { id: 'thm',      icon: '⛳', label: 'TryHackMe: Urllen.Thanakorn',    href: '#' },
  { id: 'htb',      icon: '🎯', label: 'Hack The Box: UrllenBlack',   href: '#' },
]

export default function Contact() {
  const [status, setStatus] = useState('idle') // 'idle', 'sending', 'sent', 'error'

  const handleSubmit = async (e) => {
    e.preventDefault()
    
    const form = e.target
    const name = form.elements['contact-name'].value
    const email = form.elements['contact-email'].value
    const message = form.elements['contact-msg'].value

    if (!name || !email || !message) {
      alert('Please fill out all payload fields.')
      return
    }

    setStatus('sending')

    try {
      const response = await fetch("https://formsubmit.co/ajax/thanakorn.urllen@gmail.com", {
        method: "POST",
        headers: { 
          "Content-Type": "application/json",
          "Accept": "application/json"
        },
        body: JSON.stringify({
          name: name,
          email: email,
          message: message,
          _subject: "EclipseHorizon Portfolio - New Contact Message!"
        })
      })

      if (response.ok) {
        setStatus('sent')
        setTimeout(() => {
          setStatus('idle')
          form.reset()
        }, 4000)
      } else {
        setStatus('error')
        setTimeout(() => setStatus('idle'), 4000)
      }
    } catch (err) {
      console.error(err)
      setStatus('error')
      setTimeout(() => setStatus('idle'), 4000)
    }
  }

  return (
    <section id="contact">
      <div className="section-wrapper">
        <div className="section-header">
          <div className="section-tag">// OPEN COMM CHANNEL</div>
          <h2 className="section-title">ESTABLISH <span className="neon">CONTACT</span></h2>
        </div>

        <div className={styles.grid}>
          <div className={`${styles.info} reveal-left`}>
            <p className={styles.intro}>
              พร้อม collaborate ใน CTF, Security Research, หรือ Internship opportunities เสนอตัวอย่างเต็มใจครับ
            </p>
            <div className={styles.links}>
              {LINKS.map((l) => (
                <a key={l.id} href={l.href} className={styles.linkItem}>
                  <span className={styles.linkIcon}>{l.icon}</span>
                  <span>{l.label}</span>
                </a>
              ))}
            </div>
          </div>

          <form className={`${styles.form} reveal`} onSubmit={handleSubmit} noValidate>
            <div className={styles.field}>
              <label htmlFor="contact-name">// NAME</label>
              <input id="contact-name" name="contact-name" type="text" placeholder="Your Name" autoComplete="name" required disabled={status === 'sending'} />
            </div>
            <div className={styles.field}>
              <label htmlFor="contact-email">// EMAIL</label>
              <input id="contact-email" name="contact-email" type="email" placeholder="your@email.com" autoComplete="email" required disabled={status === 'sending'} />
            </div>
            <div className={styles.field}>
              <label htmlFor="contact-msg">// MESSAGE</label>
              <textarea id="contact-msg" name="contact-msg" rows="4" placeholder="Transmit your message…" required disabled={status === 'sending'} />
            </div>
            <button 
              type="submit" 
              className={`btn btn-primary ${styles.submitBtn} ${status === 'sent' ? styles.sent : ''} ${status === 'error' ? styles.error : ''}`}
              disabled={status === 'sending' || status === 'sent'}
            >
              {status === 'sending' && '⏳ TRANSMITTING...'}
              {status === 'sent' && '✓ MESSAGE TRANSMITTED'}
              {status === 'error' && '❌ TRANSMISSION FAILED'}
              {status === 'idle' && '📨 TRANSMIT MESSAGE'}
            </button>
          </form>
        </div>
      </div>
    </section>
  )
}
