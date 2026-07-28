import { useEffect, useRef } from 'react'
import styles from './ParticleCanvas.module.css'

export default function ParticleCanvas() {
  const canvasRef = useRef(null)

  useEffect(() => {
    const canvas = canvasRef.current
    const ctx = canvas.getContext('2d')
    let animId
    let particles = []
    let binaryDrops = []

    const resize = () => {
      canvas.width = window.innerWidth
      canvas.height = window.innerHeight
    }
    resize()
    window.addEventListener('resize', resize)

    // Particle class
    class Particle {
      constructor() { this.reset() }
      reset() {
        this.x = Math.random() * canvas.width
        this.y = Math.random() * canvas.height
        this.size = Math.random() * 1.5 + 0.3
        this.speedX = (Math.random() - 0.5) * 0.4
        this.speedY = (Math.random() - 0.5) * 0.4
        const colors = ['rgba(0,255,136', 'rgba(0,191,255', 'rgba(191,0,255']
        this.colorBase = colors[Math.floor(Math.random() * colors.length)]
        this.alpha = Math.random() * 0.5 + 0.1
        this.life = Math.random() * 300 + 100
        this.age = 0
      }
      update() {
        this.x += this.speedX; this.y += this.speedY; this.age++
        if (this.age > this.life || this.x < 0 || this.x > canvas.width || this.y < 0 || this.y > canvas.height) this.reset()
      }
      draw() {
        const r = this.alpha * (1 - Math.pow((this.age / this.life) * 2 - 1, 2))
        ctx.beginPath()
        ctx.arc(this.x, this.y, this.size, 0, Math.PI * 2)
        ctx.fillStyle = `${this.colorBase},${r})`
        ctx.fill()
      }
    }

    // BinaryDrop class
    class BinaryDrop {
      constructor() { this.reset() }
      reset() {
        this.x = Math.random() * canvas.width
        this.y = -20
        this.speed = Math.random() * 0.8 + 0.3
        this.char = Math.random() > 0.5 ? '1' : '0'
        this.alpha = Math.random() * 0.1 + 0.03
        this.size = Math.floor(Math.random() * 4) + 8
      }
      update() {
        this.y += this.speed
        if (Math.random() > 0.97) this.char = Math.random() > 0.5 ? '1' : '0'
        if (this.y > canvas.height) this.reset()
      }
      draw() {
        ctx.fillStyle = `rgba(0,255,136,${this.alpha})`
        ctx.font = `${this.size}px Share Tech Mono`
        ctx.fillText(this.char, this.x, this.y)
      }
    }

    for (let i = 0; i < 70; i++) particles.push(new Particle())
    for (let i = 0; i < 50; i++) {
      const d = new BinaryDrop(); d.y = Math.random() * canvas.height; binaryDrops.push(d)
    }

    const drawConnections = () => {
      for (let i = 0; i < particles.length; i++) {
        for (let j = i + 1; j < particles.length; j++) {
          const dx = particles[i].x - particles[j].x
          const dy = particles[i].y - particles[j].y
          const dist = Math.sqrt(dx * dx + dy * dy)
          if (dist < 100) {
            ctx.beginPath()
            ctx.moveTo(particles[i].x, particles[i].y)
            ctx.lineTo(particles[j].x, particles[j].y)
            ctx.strokeStyle = `rgba(0,191,255,${0.035 * (1 - dist / 100)})`
            ctx.lineWidth = 0.5; ctx.stroke()
          }
        }
      }
    }

    const animate = () => {
      ctx.clearRect(0, 0, canvas.width, canvas.height)
      binaryDrops.forEach(d => { d.update(); d.draw() })
      drawConnections()
      particles.forEach(p => { p.update(); p.draw() })
      animId = requestAnimationFrame(animate)
    }
    animate()

    return () => {
      window.removeEventListener('resize', resize)
      cancelAnimationFrame(animId)
    }
  }, [])

  return <canvas ref={canvasRef} className={styles.canvas} />
}
