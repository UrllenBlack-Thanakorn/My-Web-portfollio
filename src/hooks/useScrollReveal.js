import { useEffect, useRef } from 'react'

export default function useScrollReveal(active) {
  const observerRef = useRef(null)

  useEffect(() => {
    if (!active) return

    observerRef.current = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add('visible')
            observerRef.current.unobserve(entry.target)
          }
        })
      },
      { threshold: 0.1, rootMargin: '0px 0px -50px 0px' }
    )

    const elements = document.querySelectorAll('.reveal, .reveal-left, .reveal-right')
    elements.forEach((el) => observerRef.current.observe(el))

    return () => observerRef.current?.disconnect()
  }, [active])
}
