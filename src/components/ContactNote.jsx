import { FileText, Linkedin, Mail } from 'lucide-react'
import '../styles/contact-note.css'

function ContactNote({ variant = 'footer' }) {
  const isSidebarNote = variant === 'sidebar'

  return (
    <footer
      className={`contact-note-section${isSidebarNote ? ' is-sidebar-note' : ''}`}
      aria-label="Contact Cher"
    >
      <div className="contact-note-meta contact-note-updated">
        <span>Last Updated</span>
        <time dateTime="2026-12-26">December 26, 2026</time>
      </div>
      <a className="contact-note-image-link" href="mailto:cherwang5200@gmail.com" title="Email Cher">
        <img
          className="contact-note-image"
          src="/images/note-transparent.png?v=2"
          alt="A note from Cher: Hello, thank you for visiting! Design is something really particular and deserves care and understanding. If something resonates with you, email cherwang5200@gmail.com."
        />
      </a>
      <div className="contact-note-meta contact-note-location">
        <span>Currently at</span>
        <span>New York</span>
      </div>

      <nav className="contact-note-links" aria-label="Contact and social links">
        <a
          className="contact-note-link"
          href="mailto:cherwang5200@gmail.com"
          aria-label="Email Cher"
          title="Email"
        >
          <Mail size={21} aria-hidden="true" />
        </a>
        <a
          className="contact-note-link"
          href="/resume.pdf"
          download
          aria-label="Download Cher's resume"
          title="Resume"
        >
          <FileText size={21} aria-hidden="true" />
        </a>
        <a
          className="contact-note-link"
          href="https://www.linkedin.com/in/cherwang0310/"
          target="_blank"
          rel="noreferrer"
          aria-label="Cher on LinkedIn"
          title="LinkedIn"
        >
          <Linkedin size={21} aria-hidden="true" />
        </a>
      </nav>
    </footer>
  )
}

export default ContactNote
