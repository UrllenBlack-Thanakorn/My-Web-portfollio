import { useState, useEffect } from 'react'
import styles from './Certifications.module.css'

const CATEGORIES = [
  { id: 'all', label: 'ALL' },
  { id: 'cert', label: 'CERTS' },
  { id: 'ctf', label: 'CTF' },
  { id: 'badge', label: 'BADGES' },
]

const ITEMS = [
  // --- Professional Certs ---
  {
    id: 'cert-crta',
    category: 'cert',
    name: 'Certified Red Team Analyst (CRTA)',
    org: 'Cyberwarfare Labs (CWL)',
    date: '10/10/2025',
    detail: 'ID: CRTA-68e87b3bd3976ffc330e5b76',
    img: '/Certification/Cert/cert_crta.png'
  },
  {
    id: 'cert-linux',
    category: 'cert',
    name: 'Linux 100: Fundamentals',
    org: 'TCM Security',
    date: '23/07/2025',
    detail: 'ID: cert.wx218128 (2 CEU Hours)',
    img: '/Certification/Cert/cert_tcm_linux.png'
  },
  {
    id: 'cert-sec-fund',
    category: 'cert',
    name: 'Practical Security Fundamentals',
    org: 'TCM Security',
    date: '23/07/2025',
    detail: 'ID: cert.s94d4h4z (9 CEU Hours)',
    img: '/Certification/Cert/cert_tcm_security.png'
  },
  {
    id: 'cert-aws',
    category: 'cert',
    name: 'AWS Academy Graduate - Cloud Foundations',
    org: 'AWS Academy',
    date: '21/11/2025',
    detail: 'Cloud Foundations - 20 hours',
    img: '/Certification/Cert/cert_aws.png'
  },
  {
    id: 'cert-cisco',
    category: 'cert',
    name: 'Introduction to Cybersecurity',
    org: 'Cisco Networking Academy',
    date: '30/07/2025',
    detail: 'Verified Student Credential',
    img: '/Certification/Cert/cert_cisco.png'
  },
  {
    id: 'cert-ms-soc',
    category: 'cert',
    name: 'Student SOC Program Foundations',
    org: 'Microsoft',
    date: '07/09/2025',
    detail: 'Student SOC Program Training',
    img: '/Certification/Cert/cert_microsoft.png'
  },
  {
    id: 'cert-basic-cyber',
    category: 'cert',
    name: 'Basic Cybersecurity',
    org: 'NCSA Thailand / MOOC',
    date: '15/07/2025',
    detail: 'ID: SPG-2ZLFAOS1MCW8L',
    img: '/Certification/Cert/cert_ncsa_basic.png'
  },
  {
    id: 'cert-found-ncsa',
    category: 'cert',
    name: 'Cybersecurity Foundation Course',
    org: 'NCSA Thailand',
    date: '2025',
    detail: 'NCSA & THNCA Foundation Course',
    img: '/Certification/Cert/cert_ncsa_foundation.png'
  },
  {
    id: 'cert-ai-gov',
    category: 'cert',
    name: 'AI Governance & Ethics',
    org: 'TDGA / DGA Thailand',
    date: '2025',
    detail: 'Digital Government Academy',
    img: '/Certification/Cert/cert_ai_ethics.png'
  },

  // --- CTF ---
  {
    id: 'ctf-top-talent',
    category: 'ctf',
    name: 'Thailand Cyber Top Talent 2025',
    org: 'NCSA',
    date: '30/08/2025',
    detail: 'Honorable Achievement with team "LnwzaHack007"',
    img: '/Certification/CTF/ctf_top_talent.png'
  },
  {
    id: 'ctf-bu-mini',
    category: 'ctf',
    name: 'BU Mini CTF Competition 2026',
    org: 'Bangkok University',
    date: '10/02/2026',
    detail: 'Certificate of Achievement - School of IT and Innovation',
    img: '/Certification/CTF/ctf_bu_mini.png'
  },
  {
    id: 'ctf-warrior',
    category: 'ctf',
    name: 'RTARF Cyber Warrior Contest 2026',
    org: 'RTARF Thailand',
    date: '2026',
    detail: 'Honorable participation and contest certificate',
    img: '/Certification/CTF/ctf_warrior.png'
  },

  // --- Badges ---
  {
    id: 'badge-pentest',
    category: 'badge',
    name: 'Pentesting Principles Badge',
    org: 'Try Hack Me',
    date: '2026',
    detail: 'Rank: Top 20% | Level 6 achieved',
    img: '/Certification/Badge/badge_pentesting.png'
  },
  {
    id: 'badge-soc',
    category: 'badge',
    name: 'First Step into SOC Badge',
    org: 'Try Hack Me',
    date: '2026',
    detail: 'Explored emerging threats & response protocols',
    img: '/Certification/Badge/badge_soc.png'
  },
]

export default function Certifications() {
  const [filter, setFilter] = useState('all')
  const [modalImg, setModalImg] = useState(null)
  const [activeIndex, setActiveIndex] = useState(0)
  const [hoveredItem, setHoveredItem] = useState(null)

  const filteredItems = filter === 'all'
    ? ITEMS
    : ITEMS.filter(item => item.category === filter)

  // Reset activeIndex when filter changes
  useEffect(() => {
    setActiveIndex(0)
  }, [filter])

  // Auto-slide effect through credentials when no card is hovered
  useEffect(() => {
    if (hoveredItem) return

    const timer = setInterval(() => {
      setActiveIndex((prev) => {
        if (filteredItems.length === 0) return 0
        return (prev + 1) % filteredItems.length
      })
    }, 4000)

    return () => clearInterval(timer)
  }, [filteredItems, hoveredItem])

  const displayedItem = hoveredItem || filteredItems[activeIndex] || null

  return (
    <section id="certs">
      <div className="section-wrapper">
        <div className="section-header">
          <div className="section-tag">// ARCHIVE &amp; VERIFICATION</div>
          <h2 className="section-title">UNLOCKED <span className="neon">ACHIEVEMENTS</span></h2>
        </div>

        {/* Top Section: Holographic preview monitor */}
        {displayedItem && (
          <div className={styles.previewContainer}>
            <div className={styles.previewMonitor}>
              <div className={styles.monitorHeader}>
                <span className={styles.monitorStatus}>● LIVE_DECRYPT_STREAM</span>
                <span className={styles.monitorTitle}>{displayedItem.name}</span>
              </div>
              <div className={styles.monitorScreen} onClick={() => setModalImg(displayedItem.img)}>
                <div className={styles.scanlineOverlay} />
                <img
                  src={displayedItem.img}
                  alt={displayedItem.name}
                  className={styles.monitorImg}
                />
                <div className={styles.overlayText}>CLICK FOR FULL VIEW</div>
              </div>
              <div className={styles.monitorFooter}>
                <span>ISSUER: {displayedItem.org}</span>
                <span>DATE: {displayedItem.date}</span>
              </div>
            </div>
          </div>
        )}

        {/* Middle Section: Filter Buttons */}
        <div className={styles.filters}>
          {CATEGORIES.map(cat => (
            <button
              key={cat.id}
              onClick={() => setFilter(cat.id)}
              className={`${styles.filterBtn} ${filter === cat.id ? styles.active : ''}`}
            >
              {cat.label}
            </button>
          ))}
        </div>

        {/* Bottom Section: Items Grid (Symmetrical 3-column layout) */}
        <div className={`${styles.grid} reveal`}>
          {filteredItems.map((item, i) => (
            <div
              key={item.id}
              className={`${styles.card} ${displayedItem?.id === item.id ? styles.cardActive : ''}`}
              onClick={() => setModalImg(item.img)}
              onMouseEnter={() => setHoveredItem(item)}
              onMouseLeave={() => {
                const idx = filteredItems.findIndex(x => x.id === item.id)
                if (idx !== -1) {
                  setActiveIndex(idx)
                }
                setHoveredItem(null)
              }}
            >
              <div className={styles.categoryBadge}>
                {item.category.toUpperCase()}
              </div>
              <div className={styles.name}>{item.name}</div>
              <div className={styles.org}>{item.org}</div>
              <div className={styles.detail}>{item.detail}</div>
              <div className={styles.cardFooter}>
                <span className={styles.date}>{item.date}</span>
                <span className={styles.viewLink}>VIEW DETAILS 🔍</span>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Modal for displaying Certificate Image */}
      {modalImg && (
        <div className={styles.modal} onClick={() => setModalImg(null)}>
          <div className={styles.modalContent} onClick={e => e.stopPropagation()}>
            <button className={styles.closeBtn} onClick={() => setModalImg(null)}>×</button>
            <img src={modalImg} alt="Certificate Scan" className={styles.modalImg} />
          </div>
        </div>
      )}
    </section>
  )
}
