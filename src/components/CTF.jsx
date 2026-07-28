import styles from './CTF.module.css'

const BOARD = [
  { rank: '#001', event: 'HACK THE BOX APOCALYPSE 2026', team: 'BU-iTi CTF Team', score: '57,900 pts', place: '171st', placeType: 'normal' },
  { rank: '#002', event: 'RTARF Cyber Warrior Contest 2026', team: 'BU FlagOps', score: '1,200 pts', place: '18th', placeType: 'silver' },
  { rank: '#003', event: 'Secplayground Cyber Splash 2026', team: 'Team Name Cannot be empty', score: '2,249 pts', place: '26th', placeType: 'normal' },
  { rank: '#004', event: 'Bu MINICTF 2026', team: 'AmericanoMaiwanx', score: '1,660 pts', place: '10th', placeType: 'gold' },
  { rank: '#005', event: 'NCSA Thailand Cyber Top Talent 2025', team: 'LnwzaHack007', score: '601 pts', place: '345th', placeType: 'normal' },
]

export default function CTF() {
  return (
    <section id="ctf">
      <div className="section-wrapper">
        <div className="section-header">
          <div className="section-tag">// BATTLE RECORD</div>
          <h2 className="section-title">CTF <span className="neon">ACHIEVEMENTS</span></h2>
        </div>

        <div className={styles.layout}>
          {/* Scoreboard */}
          <div className={`${styles.scoreboard} reveal`}>
            <div className={styles.header}>
              <span>INDEX</span><span>EVENT</span><span>TEAM</span>
              <span>SCORE</span><span>RANK</span>
            </div>
            {BOARD.map((r, i) => (
              <div
                key={r.rank}
                className={`${styles.row} reveal`}
                style={{ transitionDelay: `${i * 0.08}s` }}
              >
                <span className={styles.rankNum}>{r.rank}</span>
                <span className={styles.eventTitle}>{r.event}</span>
                <span>{r.team}</span>
                <span className={styles.score}>{r.score}</span>
                <span className={`${styles.place} ${styles[r.placeType]}`}>{r.place}</span>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}
