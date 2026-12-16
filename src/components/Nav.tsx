import { useState } from 'react'

const links = [
  { href: '#projects', label: 'Projects' },
  { href: '#more-builds', label: 'More builds' },
  { href: '#about', label: 'About' },
]

export function Nav() {
  const [open, setOpen] = useState(false)

  function close() {
    setOpen(false)
  }

  return (
    <header className="nav">
      <div className="nav-inner">
        <a className="nav-brand" href="#top" onClick={close}>
          Syarta Pajaziti
        </a>
        <button
          type="button"
          className="nav-toggle"
          aria-expanded={open}
          aria-controls="site-nav"
          onClick={() => setOpen((value) => !value)}
        >
          {open ? 'Close' : 'Menu'}
        </button>
        <nav id="site-nav" className={open ? 'nav-links is-open' : 'nav-links'}>
          {links.map((link) => (
            <a key={link.href} href={link.href} onClick={close}>
              {link.label}
            </a>
          ))}
          <a className="button button-light" href="#contact" onClick={close}>
            Say hello
          </a>
        </nav>
      </div>
    </header>
  )
}
