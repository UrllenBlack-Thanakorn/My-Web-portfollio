import styles from './Experience.module.css'

const EXPERIENCES = [
  {
    id: 1,
    role: 'Project Manager & Full Stack Developer',
    company: 'Industry-Driven Innovation Project',
    subtitle: 'Bangkok University × Partner Industry',
    period: '01/2026 - Present',
    points: [
      'Integrated Artificial Intelligence (AI) solutions into the core architecture of full-stack web applications.',
      'Structured software design patterns, coordinated development timelines, and managed team deliverables.',
      'Liaised between university academic stakeholders and industry partners to align requirements and report project milestones.'
    ]
  },
  {
    id: 2,
    role: 'COSI Program Participant',
    company: 'Center of Specialty Innovation',
    subtitle: 'Research & Development Center',
    period: '06/2024 - 12/2024',
    points: [
      'Designed and implemented software logic and backend services for IoT controller subsystems.',
      'Developed data ingestion pipelines and system logic to process and filter input from multi-sensor modules.',
      'Established secure and real-time data communication channels (MQTT/WebSockets) to integrate IoT devices with core applications.'
    ]
  }
]

export default function Experience() {
  return (
    <section id="experience">
      <div className="section-wrapper">
        <div className="section-header">
          <div className="section-tag">// ACTIVE DUTY &amp; PROJECTS</div>
          <h2 className="section-title">WORK <span className="neon">EXPERIENCE</span></h2>
        </div>

        <div className={styles.timeline}>
          {EXPERIENCES.map((exp, idx) => (
            <div
              key={exp.id}
              className={`${styles.item} reveal`}
              style={{ transitionDelay: `${idx * 0.15}s` }}
            >
              {/* Timeline dot and line */}
              <div className={styles.marker}>
                <div className={styles.dot} />
                {idx < EXPERIENCES.length - 1 && <div className={styles.line} />}
              </div>

              {/* Experience Details Card */}
              <div className={styles.card}>
                <div className={styles.cardHeader}>
                  <div>
                    <h3 className={styles.role}>{exp.role}</h3>
                    <div className={styles.company}>
                      {exp.company} <span className={styles.subtitle}>({exp.subtitle})</span>
                    </div>
                  </div>
                  <span className={styles.period}>{exp.period}</span>
                </div>
                <ul className={styles.pointsList}>
                  {exp.points.map((p, pIdx) => (
                    <li key={pIdx} className={styles.point}>
                      <span className={styles.bullet}>&gt;</span>
                      <span className={styles.pointText}>{p}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
