function Navbar() {
  return (
    <header className="navbar">
      <a className="brand" href="/">
        HARSHIT SINHA
      </a>

      <nav className="nav-links" aria-label="Primary navigation">
        <a href="#work">WORK</a>
        <a href="#visuals">VISUALS</a>
        <a href="#growth">GROWTH</a>
        <a href="#about">ABOUT</a>
        <a href="#skills">SKILLS</a>
        <a href="#contact">CONTACT</a>
      </nav>

      <a className="resume-link" href="#resume">
        RESUME ↗
      </a>
    </header>
  )
}

export default Navbar