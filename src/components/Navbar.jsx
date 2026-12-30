import { useState } from 'react'

const navigationLinks = [
  { label: 'WORK', href: '#work' },
  { label: 'VISUALS', href: '#visuals' },
  { label: 'GROWTH', href: '#growth' },
  { label: 'ABOUT', href: '#about' },
  { label: 'SKILLS', href: '#skills' },
  { label: 'CONTACT', href: '#contact' },
]

function Navbar() {
  const [menuOpen, setMenuOpen] = useState(false)

  const closeMenu = () => setMenuOpen(false)

  return (
    <header className="navbar">
      <a className="brand" href="/" onClick={closeMenu}>
        HARSHIT SINHA
      </a>

      <nav
        id="primary-navigation"
        className={`nav-links${menuOpen ? ' nav-links-open' : ''}`}
        aria-label="Primary navigation"
      >
        {navigationLinks.map((link) => (
          <a key={link.href} href={link.href} onClick={closeMenu}>
            {link.label}
          </a>
        ))}
      </nav>

      <button
        className="mobile-menu-toggle"
        type="button"
        aria-controls="primary-navigation"
        aria-expanded={menuOpen}
        aria-label={menuOpen ? 'Close navigation menu' : 'Open navigation menu'}
        onClick={() => setMenuOpen((open) => !open)}
      >
        {menuOpen ? 'CLOSE ×' : 'MENU +'}
      </button>

      <a className="resume-link" href="/resume.pdf" download>
        RESUME ↗
      </a>
    </header>
  )
}

export default Navbar
