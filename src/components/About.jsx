import styles from './About.module.css'

const CARDS = [
  {
    id: 'mission',
    icon: '🛡',
    title: 'MISSION',
    text: 'มุ่งพัฒนาตัวเองสู่การเป็น Security Engineer ที่เชี่ยวชาญ Penetration Testing และ Incident Response',
  },
  {
    id: 'playstyle',
    icon: '⚔',
    title: 'PLAYSTYLE',
    text: 'Red Team thinker, Blue Team defender — ผสมผสานทักษะ offensive & defensive security เข้าด้วยกัน',
  },
  {
    id: 'loadout',
    icon: '🔧',
    title: 'LOADOUT',
    text: 'Kali Linux · Burp Suite · Wireshark · Metasploit · Python · Nmap · Ghidra · Docker',
  },
]

export default function About() {
  return (
    <section id="about">
      <div className="section-wrapper">
        <div className="section-header">
          <div className="section-tag">// MISSION BRIEFING</div>
          <h2 className="section-title">ABOUT <span className="neon">ME</span></h2>
        </div>

        <div className={styles.grid}>
          {/* Terminal */}
          <div className={`${styles.terminal} reveal-left`}>
            <div className={styles.termBar}>
              <span className={`${styles.dot} ${styles.red}`}/>
              <span className={`${styles.dot} ${styles.yellow}`}/>
              <span className={`${styles.dot} ${styles.green}`}/>
              <span className={styles.termTitle}>terminal — bash</span>
            </div>
            <div className={styles.termBody}>
              <TermLine prompt="user@eclipsehorizon:~$" cmd="whoami" />
              <TermOut>Thanakorn Kasaiklang — CS Student @ Bangkok University</TermOut>
              <TermLine prompt="user@eclipsehorizon:~$" cmd="cat interests.txt" />
              <TermOut>► Cybersecurity &amp; Threat Assessment</TermOut>
              <TermOut>► Data Science &amp; Security Analytics</TermOut>
              <TermOut>► Vulnerability Management</TermOut>
              <TermLine prompt="user@eclipsehorizon:~$" cmd="cat education.txt" />
              <TermOut>🎓 BSc. Computer Science</TermOut>
              <TermOut>   Bangkok University</TermOut>
              <TermOut>   Specializing in Data Science &amp; Cybersecurity</TermOut>
              <div className={styles.termLine}>
                <span className={styles.prompt}>user@eclipsehorizon:~$</span>
                <span className={`${styles.cmd} ${styles.blink}`}>_</span>
              </div>
            </div>
          </div>

          {/* Info Cards */}
          <div className={`${styles.cards} reveal`}>
            {CARDS.map((c, i) => (
              <div
                key={c.id}
                className={styles.card}
                style={{ transitionDelay: `${i * 0.1}s` }}
              >
                <div className={styles.cardIcon}>{c.icon}</div>
                <h3 className={styles.cardTitle}>{c.title}</h3>
                <p className={styles.cardText}>{c.text}</p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}

function TermLine({ prompt, cmd }) {
  return (
    <div className={styles.termLine}>
      <span className={styles.prompt}>{prompt}</span>
      <span className={styles.cmd}>{cmd}</span>
    </div>
  )
}
function TermOut({ children }) {
  return <div className={styles.termOut}>{children}</div>
}
