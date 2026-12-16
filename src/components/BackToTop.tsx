import { useEffect, useState } from 'react'

export function BackToTop() {
  const [visible, setVisible] = useState(false)

  useEffect(() => {
    const onScroll = () => setVisible(window.scrollY > 480)
    onScroll()
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  return (
    <a
      className={visible ? 'to-top is-visible' : 'to-top'}
      href="#top"
      aria-label="Back to top"
    >
      <span className="to-top-glow" aria-hidden="true" />
      <span className="to-top-ring" aria-hidden="true" />
      <span className="to-top-core">
        <svg viewBox="0 0 24 24" aria-hidden="true">
          <path d="M6.5 14.5 12 8l5.5 6.5" />
        </svg>
      </span>
    </a>
  )
}
