import styles from './Projects.module.css'

const PROJECTS = [
  {
    id: 'p6',
    badge: 'IN PROGRESS',
    badgeType: 'inprogress',
    category: 'Applied AI & NLP',
    title: 'AI Voice Analyzer - Customer Insight',
    desc: 'ระบบประมวลผลและวิเคราะห์ข้อมูลเสียงลูกค้า (Customer Insight) เพื่อค้นหาประเด็นทางธุรกิจสำหรับแบรนด์ Omazz โดยประยุกต์ใช้โมเดลปัญญาประดิษฐ์ภายในเครื่อง (Local AI Backend พัฒนาด้วย Python FastAPI) ร่วมกับ React ในการแปลงเสียงเป็นข้อความ แยกแยะผู้พูด และวิเคราะห์ความรู้สึกรวมถึงสรุปประเด็นผ่านโมเดล Whisper, PyAnnote, Llama และ Typhoon ในรูปแบบ Batch-processing',
    tags: ['React', 'FastAPI', 'Whisper', 'Llama', 'Typhoon', 'PyAnnote'],
    link: '#',
    img: '/Project/AI Voice Analyze Customerinsight from Call Center.png'
  },
  {
    id: 'p7',
    badge: 'PROTOTYPE COMPLETE',
    badgeType: 'prototype',
    category: 'AI & Backend',
    title: 'AI OCR Transcript Difference Academy',
    desc: 'ระบบดึงข้อมูลและวิเคราะห์ความแตกต่างของใบแสดงผลการเรียน (Transcript) ด้วยระบบ AI OCR โดยรับผิดชอบหลักในการออกแบบและพัฒนาฝั่ง Backend ด้วย Python FastAPI ร่วมกับการบูรณาการโมเดลภาษาขนาดใหญ่ (LLM) เพื่อใช้จัดระเบียบข้อมูล คัดกรอง และเปรียบเทียบข้อมูลหลักสูตรทางวิชาการระหว่างสถาบันต่าง ๆ ได้อย่างถูกต้องแม่นยำ',
    tags: ['Python', 'FastAPI', 'OCR', 'LLM Integration', 'Backend'],
    link: '#',
    img: '/Project/AI OCR Transcript Difference Academy2.png'
  },
  {
    id: 'p8',
    badge: 'PROTOTYPE COMPLETE',
    badgeType: 'prototype',
    category: 'IoT & System Integration',
    title: 'SkyWarden - IoT Controller Subsystem',
    desc: 'ระบบควบคุมทางกายภาพและอุปกรณ์ IoT ภายใต้โครงการพัฒนาเทคโนโลยี SkyWarden โดยรับผิดชอบหลักในการออกแบบและพัฒนาซอฟต์แวร์ระบบควบคุม (Controller Subsystem Logic) และตรรกะการประมวลผลเพื่อจัดการข้อมูลจากเซนเซอร์ต่าง ๆ พร้อมออกแบบโปรโตคอลการสื่อสารข้อมูลแบบเรียลไทม์ (เช่น MQTT, WebSockets) เพื่อเชื่อมต่อและบูรณาการข้อมูลอุปกรณ์เข้ากับระบบคลาวด์หรือระบบประมวลผลหลักได้อย่างมีประสิทธิภาพ',
    tags: ['IoT', 'Backend Integration', 'API Development', 'System Integration'],
    link: '#',
    img: '/Project/SkyWarden IOT Control Part.png'
  },
  {
    id: 'p5',
    badge: 'MISSION COMPLETE',
    badgeType: 'complete',
    category: 'OS Customization',
    title: '11TinyGame-Dev',
    desc: 'การปรับแต่งระบบปฏิบัติการ Windows 11 (Custom OS Image) ที่อ้างอิงจากโครงการ Tiny11 โดยการถอดถอนแอปพลิเคชันและส่วนประกอบที่ไม่มีความจำเป็นของระบบออกทั้งหมด เพื่อลดการใช้ทรัพยากรเครื่องและเพิ่มประสิทธิภาพการทำงาน เหมาะสำหรับคอมพิวเตอร์รุ่นเก่าเพื่อใช้ในการพัฒนาซอฟต์แวร์ (Dev) และการเล่นเกมได้อย่างลื่นไหล พร้อมเปิดใช้งานคุณสมบัติการข้ามขั้นตอนการตรวจสอบระบบขั้นต่ำ (Bypass TPM 2.0 / Secure Boot) และยังคงรองรับการทำงานของ WSL และ .NET 3.5 ได้อย่างสมบูรณ์',
    tags: ['Windows 11', 'Tiny11', 'OS Customization', 'WSL'],
    link: 'https://github.com/UrllenBlack-Thanakorn/11TinyGame-Dev',
    img: '/Project/Example Use On Predator_Helios300_G3571.png'
  },
]

export default function Projects() {
  return (
    <section id="projects">
      <div className="section-wrapper">
        <div className="section-header">
          <div className="section-tag">// MISSION LOG</div>
          <h2 className="section-title">FEATURED <span className="neon">PROJECTS</span></h2>
        </div>
        <div className={styles.grid}>
          {PROJECTS.map((p, i) => (
            <a
              key={p.id}
              href={p.link}
              target="_blank"
              rel="noopener noreferrer"
              className={`${styles.card} ${p.badgeType === 'featured' ? styles.featured : ''} reveal`}
              style={{ transitionDelay: `${i * 0.1}s` }}
            >
              {p.img && (
                <div className={styles.imageContainer}>
                  <img src={p.img} alt={p.title} className={styles.projectImg} />
                </div>
              )}
              <span className={`${styles.badge} ${styles[p.badgeType]}`}>{p.badge}</span>
              <div className={styles.category}>{p.category}</div>
              <h3 className={styles.title}>{p.title}</h3>
              <p className={styles.desc}>{p.desc}</p>
              <div className={styles.tags}>
                {p.tags.map((t) => <span key={t} className={styles.tag}>{t}</span>)}
              </div>
              <div className={styles.footer}>
                <span className={styles.link}>GitHub →</span>
              </div>
            </a>
          ))}
        </div>
      </div>
    </section>
  )
}
