import { useState } from 'react'
import styles from './Skills.module.css'

/* ---- Tree coordinate space ---- */
const TW = 1310
const TH = 560

const NODES = [
  // Root
  { id: 'root', x: 655, y: 52, icon: '🔐', label: 'UrllenBlack', type: 'root', color: '#e0e8f0', parent: null },
  // Category branches
  { id: 'basics', x: 138, y: 178, icon: '⌨', label: 'BASICS', type: 'cat', color: '#00ff88', parent: 'root' },
  { id: 'redteam', x: 400, y: 178, icon: '⚔', label: 'RED TEAM', type: 'cat', color: '#ff2255', parent: 'root' },
  { id: 'blueteam', x: 740, y: 178, icon: '🛡', label: 'BLUE TEAM', type: 'cat', color: '#00bfff', parent: 'root' },
  { id: 'prog', x: 1120, y: 178, icon: '💻', label: 'PROGRAMMING', type: 'cat', color: '#bf00ff', parent: 'root' },
  // BASICS skills
  { id: 'linux', x: 68, y: 342, icon: '🐧', label: 'Linux CMD', type: 'skill', color: '#00ff88', parent: 'basics', pct: 80, rating: '8/10', badge: 'Very Good' },
  { id: 'python', x: 212, y: 342, icon: '🐍', label: 'Python', type: 'skill', color: '#00ff88', parent: 'basics', pct: 70, rating: '7/10', badge: 'Good' },
  { id: 'kali', x: 68, y: 490, icon: '🐉', label: 'Kali Linux', type: 'skill', color: '#00ff88', parent: 'linux', pct: 72, rating: '7.2/10', badge: 'Good' },
  // RED TEAM skills
  { id: 'nmap', x: 305, y: 342, icon: '🔍', label: 'Recon / Nmap', type: 'skill', color: '#ff2255', parent: 'redteam', pct: 65, rating: '6.5/10', badge: 'Mid' },
  { id: 'webapp', x: 425, y: 342, icon: '🕷', label: 'Web Hacking', type: 'skill', color: '#ff2255', parent: 'redteam', pct: 60, rating: '6/10', badge: 'Mid' },
  { id: 'mobile', x: 558, y: 342, icon: '📱', label: 'Mobile Pentest', type: 'skill', color: '#ff2255', parent: 'redteam', pct: 30, rating: '3/10', badge: 'Beginner' },
  { id: 'privesc', x: 332, y: 490, icon: '⬆', label: 'Priv.Escalation', type: 'skill', color: '#ff2255', parent: 'redteam', pct: 55, rating: '5.5/10', badge: 'Intermediate' },
  { id: 'osint', x: 490, y: 490, icon: '👁', label: 'OSINT', type: 'skill', color: '#ff2255', parent: 'redteam', pct: 48, rating: '4.8/10', badge: 'Basic+' },
  // BLUE TEAM skills
  { id: 'reveng', x: 648, y: 342, icon: '🔬', label: 'Rev.Eng', type: 'skill', color: '#00bfff', parent: 'blueteam', pct: 30, rating: '3/10', badge: 'Beginner' },
  { id: 'forensics', x: 808, y: 342, icon: '🔎', label: 'Forensics', type: 'skill', color: '#00bfff', parent: 'blueteam', pct: 30, rating: '3/10', badge: 'Beginner' },
  { id: 'crypto', x: 740, y: 490, icon: '🔑', label: 'Cryptography', type: 'skill', color: '#00bfff', parent: 'blueteam', pct: 50, rating: '5/10', badge: 'Basic-Mid' },
  // PROGRAMMING skills
  { id: 'react', x: 995, y: 342, icon: '⚛', label: 'React', type: 'skill', color: '#bf00ff', parent: 'prog', pct: 70, rating: '7/10', badge: 'Good' },
  { id: 'php', x: 1120, y: 342, icon: '🐘', label: 'PHP', type: 'skill', color: '#bf00ff', parent: 'prog', pct: 60, rating: '6/10', badge: 'Good' },
  { id: 'python_prog', x: 1242, y: 342, icon: '🐍', label: 'Python', type: 'skill', color: '#bf00ff', parent: 'prog', pct: 70, rating: '7/10', badge: 'Good' },
  { id: 'c', x: 1062, y: 490, icon: '⚙', label: 'C / C#', type: 'skill', color: '#bf00ff', parent: 'prog', pct: 35, rating: '3.5/10', badge: 'Beginner' },
  { id: 'swift', x: 1190, y: 490, icon: '🦅', label: 'Swift', type: 'skill', color: '#bf00ff', parent: 'prog', pct: 28, rating: '2.8/10', badge: 'Beginner' },
]

const MAP = Object.fromEntries(NODES.map(n => [n.id, n]))
const EDGES = NODES.filter(n => n.parent).map(n => ({ f: MAP[n.parent], t: n }))

/** Smooth cubic bezier from parent → child */
function bezPath(f, t) {
  const my = (f.y + t.y) / 2
  return `M ${f.x} ${f.y} C ${f.x} ${my}, ${t.x} ${my}, ${t.x} ${t.y}`
}

/** Level dots  ●●●●●●○○○○ */
function LevelDots({ pct, color }) {
  const filled = Math.round(pct / 10)
  return (
    <div className={styles.dots}>
      {Array.from({ length: 10 }, (_, i) => (
        <span
          key={i}
          className={styles.dot}
          style={{ background: i < filled ? color : 'rgba(255,255,255,0.12)' }}
        />
      ))}
    </div>
  )
}

const TOOLS = [
  'Kali Linux', 'Burp Suite', 'Metasploit', 'Wireshark', 'Nmap', 'Ghidra',
  'Docker', 'VirtualBox', 'SQLMap', 'John the Ripper', 'Hashcat', 'Aircrack-ng',
]

export default function Skills() {
  const [hovered, setHovered] = useState(null)

  const radius = { root: 36, cat: 27, skill: 22 }

  return (
    <section id="skills">
      <div className="section-wrapper">
        <div className="section-header">
          <div className="section-tag">// CHARACTER STATS</div>
          <h2 className="section-title">SKILL <span className="neon">TREE</span></h2>
        </div>

        {/* ── Scrollable tree canvas ── */}
        <div className={styles.scroll}>
          <div className={styles.tree} style={{ width: TW, height: TH }}>

            {/* SVG bezier connections */}
            <svg className={styles.svg} width={TW} height={TH}>
              <defs>
                {['#00ff88', '#ff2255', '#00bfff', '#bf00ff', '#e0e8f0'].map(c => (
                  <filter key={c} id={`glow${c.replace('#', '')}`}
                    x="-60%" y="-60%" width="220%" height="220%">
                    <feGaussianBlur in="SourceGraphic" stdDeviation="4" result="b" />
                    <feMerge><feMergeNode in="b" /><feMergeNode in="SourceGraphic" /></feMerge>
                  </filter>
                ))}
              </defs>

              {EDGES.map(({ f, t }) => {
                const active = hovered === f.id || hovered === t.id
                return (
                  <path
                    key={`${f.id}→${t.id}`}
                    d={bezPath(f, t)}
                    fill="none"
                    stroke={t.color}
                    strokeWidth={active ? 2.5 : 1.2}
                    strokeOpacity={active ? 1 : 0.18}
                    filter={active ? `url(#glow${t.color.replace('#', '')})` : undefined}
                    style={{ transition: 'stroke-opacity .3s, stroke-width .3s' }}
                  />
                )
              })}
            </svg>

            {/* Nodes */}
            {NODES.map(n => {
              const r = radius[n.type] ?? 22
              const isHov = hovered === n.id
              const dim = n.type === 'skill' && n.pct <= 35

              return (
                <div
                  key={n.id}
                  className={`${styles.nodeWrap} ${isHov ? styles.nodeActive : ''}`}
                  style={{ left: n.x, top: n.y }}
                  onMouseEnter={() => setHovered(n.id)}
                  onMouseLeave={() => setHovered(null)}
                >
                  {/* Circle */}
                  <div
                    className={`${styles.node} ${styles[`nType_${n.type}`]} ${dim ? styles.nodeDim : ''} ${isHov ? styles.nodeGlow : ''}`}
                    style={{
                      width: r * 2, height: r * 2,
                      borderColor: n.color,
                      boxShadow: isHov
                        ? `0 0 22px ${n.color}, 0 0 44px ${n.color}55`
                        : `0 0 7px ${n.color}44`,
                    }}
                  >
                    <span className={styles.icon}>{n.icon}</span>
                    {/* Pulse ring only on root */}
                    {n.type === 'root' && <span className={styles.pulse} style={{ borderColor: n.color }} />}
                  </div>

                  {/* Label */}
                  <div className={styles.nodeLabel} style={{ color: n.color }}>
                    {n.label}
                  </div>

                  {/* Mini progress bar (skills only) */}
                  {n.type === 'skill' && (
                    <div className={styles.miniBar}>
                      <div className={styles.miniFill} style={{ width: n.pct + '%', background: n.color }} />
                    </div>
                  )}

                  {/* Hover Tooltip (skills only) */}
                  {n.type === 'skill' && isHov && (
                    <div className={styles.tooltip} style={{ '--tc': n.color }}>
                      <div className={styles.ttHeader}>
                        <span className={styles.ttIcon}>{n.icon}</span>
                        <span className={styles.ttName}>{n.label}</span>
                      </div>
                      <LevelDots pct={n.pct} color={n.color} />
                      <div className={styles.ttRating} style={{ color: n.color }}>{n.rating}</div>
                      <span className={styles.ttBadge} style={{ borderColor: n.color, color: n.color }}>
                        {n.badge}
                      </span>
                    </div>
                  )}
                </div>
              )
            })}
          </div>
        </div>

        {/* Tool badges infinite scroll */}
        <div className={styles.badgeWrap}>
          <div className={styles.badgeTrack}>
            {[...TOOLS, ...TOOLS].map((t, i) => (
              <span key={i} className={styles.badge}>{t}</span>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}
