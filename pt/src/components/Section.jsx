import { useEffect, useRef } from 'react'
export default function Section({ id, title, children }) {
  const ref = useRef(null)
  useEffect(() => {
    const el = ref.current
    if (!el || !('IntersectionObserver' in window)) { el?.classList.add('in'); return }
    const io = new IntersectionObserver(([e]) => { if (e.isIntersecting) { el.classList.add('in'); io.disconnect() } }, { threshold: 0.1 })
    io.observe(el); return () => io.disconnect()
  }, [])
  return (
    <section id={id} className="section reveal" ref={ref} aria-labelledby={`${id}-h`}>
      <div className="wrap"><h2 id={`${id}-h`}>{title}</h2>{children}</div>
    </section>
  )
}
