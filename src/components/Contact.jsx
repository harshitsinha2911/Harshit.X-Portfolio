
import SectionLabel from './SectionLabel'

const contactLinks = [
  {
    number: '01',
    action: 'DIRECT',
    platform: 'EMAIL',
    detail: 'For conversations and opportunities.',
    href: 'mailto:harshitsujal29@gmail.com',
    icon: 'mail',
  },
  {
    number: '02',
    action: 'CONNECT',
    platform: 'LINKEDIN',
    detail: 'Connect professionally.',
    href: 'https://www.linkedin.com/in/harshit-sinha-2911afb/',
    icon: 'linkedin',
  },
  {
    number: '03',
    action: 'CODE',
    platform: 'GITHUB',
    detail: 'Explore projects and experiments.',
    href: 'https://github.com/harshitsinha2911',
    icon: 'github',
  },
  {
    number: '04',
    action: 'PORTFOLIO',
    platform: 'BEHANCE',
    detail: 'Explore visual and design work.',
    href: 'https://www.behance.net/harshitsinha16',
    icon: 'behance',
  },
]

function ContactIcon({ type }) {
  if (type === 'github') {
    return (
      <svg viewBox="0 0 24 24" aria-hidden="true">
        <path
          fill="currentColor"
          d="M12 .9a11.1 11.1 0 0 0-3.51 21.63c.55.1.76-.24.76-.54v-2.1c-3.1.67-3.75-1.32-3.75-1.32-.5-1.29-1.24-1.63-1.24-1.63-1.01-.69.08-.68.08-.68 1.12.08 1.71 1.15 1.71 1.15.99 1.7 2.6 1.21 3.23.92.1-.72.39-1.21.7-1.49-2.48-.28-5.09-1.24-5.09-5.5 0-1.21.43-2.2 1.15-2.98-.12-.28-.5-1.41.11-2.94 0 0 .94-.3 3.05 1.14A10.6 10.6 0 0 1 12 6.18c.95 0 1.9.13 2.8.38 2.12-1.44 3.05-1.14 3.05-1.14.61 1.53.23 2.66.12 2.94.71.78 1.14 1.77 1.14 2.98 0 4.27-2.61 5.22-5.1 5.5.4.35.75 1.03.75 2.08v3.07c0 .3.2.65.76.54A11.1 11.1 0 0 0 12 .9Z"
        />
      </svg>
    )
  }

  if (type === 'linkedin') {
    return (
      <svg viewBox="0 0 24 24" aria-hidden="true">
        <path
          fill="currentColor"
          d="M5.16 3.2a2.16 2.16 0 1 1 0 4.32 2.16 2.16 0 0 1 0-4.32ZM3.3 9h3.73v12H3.3V9Zm5.99 0h3.57v1.64h.05c.5-.95 1.71-1.95 3.53-1.95 3.78 0 4.48 2.49 4.48 5.73V21h-3.73v-5.83c0-1.39-.03-3.18-1.94-3.18-1.94 0-2.24 1.52-2.24 3.08V21H9.29V9Z"
        />
      </svg>
    )
  }

  if (type === 'mail') {
  return (
    <svg viewBox="0 0 24 24" aria-hidden="true">
      <path
        d="M3 18V6l9 7 9-7v12"
        fill="none"
        stroke="currentColor"
        strokeWidth="2.5"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  )
}

  return <span className="behance-wordmark">Bē</span>
}

function Contact() {
  return (
    <section id="contact" className="contact-section">
      <div className="contact-topline">
        <SectionLabel>08 / LET'S CONNECT</SectionLabel>
        <span>// OPEN TO INTERESTING CONVERSATIONS</span>
      </div>

      <div className="contact-main">
        <div className="contact-copy">
          <span className="contact-kicker">
            HAVE SOMETHING WORTH BUILDING?
          </span>

          <h2>
  <span className="contact-heading-primary">GOT A PROBLEM</span>
  <span className="contact-heading-accent">WORTH BUILDING?</span>
</h2>

          <p>
            Whether it starts with a product idea, a creative challenge or a
            marketing problem, I am always open to thoughtful collaborations
            and interesting conversations.
          </p>

          <a
            href="mailto:harshitsujal29@gmail.com"
            className="contact-cta"
          >
            LET'S TALK ↗
          </a>
        </div>

        <div className="contact-cards">
          {contactLinks.map((link) => (
            <a
              key={link.number}
              className="contact-card"
              href={link.href}
              target={link.href.startsWith('mailto:') ? undefined : '_blank'}
              rel={link.href.startsWith('mailto:') ? undefined : 'noreferrer'}
            >
              <div className="contact-card-top">
                <span>{link.number} / {link.action}</span>
                <span className="contact-card-symbol">
                  <ContactIcon type={link.icon} />
                </span>
              </div>

              <div className="contact-card-bottom">
                <strong>{link.platform}</strong>
                <span>{link.detail}</span>
                <span className="contact-card-arrow">↗</span>
              </div>
            </a>
          ))}
        </div>
      </div>
    </section>
  )
}

export default Contact
