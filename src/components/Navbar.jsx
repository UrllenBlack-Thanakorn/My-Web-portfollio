import { useEffect, useState } from 'react'
import styles from './Navbar.module.css'

const NAV_LINKS = [
  { href: '#about',    label: '// ABOUT'    },
  { href: '#skills',   label: '// SKILLS'   },
  { href: '#projects', label: '// PROJECTS' },
  { href: '#ctf',      label: '// CTF'      },
  { href: '#contact',  label: '// CONTACT'  },
]

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false)
  const [active, setActive] = useState('')

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 50)
    window.addEventListener('scroll', onScroll)
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  useEffect(() => {
    const sections = document.querySelectorAll('section[id]')
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((e) => { if (e.isIntersecting) setActive(e.target.id) })
      },
      { threshold: 0.4 }
    )
    sections.forEach((s) => observer.observe(s))
    return () => observer.disconnect()
  }, [])

  return (
    <nav className={`${styles.nav} ${scrolled ? styles.scrolled : ''}`}>
      <div className={styles.logo}>
        <span className={styles.bracket}>[</span>UrllenBlack<span className={styles.bracket}>]</span>
      </div>
      <ul className={styles.links}>
        {NAV_LINKS.map((l) => (
          <li key={l.href}>
            <a
              href={l.href}
              className={`${styles.link} ${active === l.href.slice(1) ? styles.active : ''}`}
            >
              {l.label}
            </a>
          </li>
        ))}
      </ul>
      <div className={styles.status}>
        <span className={styles.dot} />
        <span>SECURE</span>
      </div>
    </nav>
  )
}
