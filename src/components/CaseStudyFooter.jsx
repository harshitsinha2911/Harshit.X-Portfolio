
function CaseStudyFooter() {
  const footerLinks = [
    { label: 'WORK', href: '/#work' },
    { label: 'VISUALS', href: '/#visuals' },
    { label: 'GROWTH', href: '/#growth' },
    { label: 'ABOUT', href: '/#about' },
    { label: 'SKILLS', href: '/#skills' },
    { label: 'CONTACT', href: '/#contact' },
  ]

  return (
    <footer className="case-study-footer">
      <div className="case-footer-top">
        <a href="/" className="case-footer-brand">
          HARSHIT.X
        </a>

        <span className="case-footer-year">2026</span>
      </div>

      <div className="case-footer-tagline">
        ENGINEERING SYSTEMS · VISUAL DESIGN · GROWTH // 2026
      </div>

      <nav className="case-footer-nav" aria-label="Footer navigation">
        {footerLinks.map((link) => (
          <a key={link.label} href={link.href}>
            {link.label}
          </a>
        ))}
      </nav>

      <p className="case-footer-copyright">
        © 2026 HARSHIT SINHA. ALL RIGHTS RESERVED.
      </p>

      <p className="case-footer-built">
        BUILT WITH CODE &amp; CURIOSITY.
      </p>
    </footer>
  )
}

export default CaseStudyFooter
