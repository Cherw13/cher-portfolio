import { useState } from 'react'
import { FileText, Linkedin, Mail } from 'lucide-react'
import ContactNote from './ContactNote'

function UserProfile({ onNavigate }) {
  const [avatarClicked, setAvatarClicked] = useState(false)

  return (
    <div className="sidebar-profile-content">
      <section className="profile-introduction" aria-label="About Cher">
        <h2 className="profile-name">Cher Wang</h2>
        <span className="profile-avatar-hint">
          {avatarClicked ? 'Nice to meet you!' : 'Click me'}
        </span>
        <button
          className="profile-avatar-button"
          type="button"
          aria-label={avatarClicked ? "Show Cher's regular avatar" : 'Show Cher waving'}
          aria-pressed={avatarClicked}
          onClick={() => setAvatarClicked((clicked) => !clicked)}
        >
          <img
            className={`profile-picture${avatarClicked ? '' : ' is-visible'}`}
            src="/images/character-resting.png"
            alt=""
            aria-hidden="true"
          />
          <img
            className={`profile-picture${avatarClicked ? ' is-visible' : ''}`}
            src="/images/character-waving.png"
            alt=""
            aria-hidden="true"
          />
        </button>
      </section>

      <div className="sidebar-profile-details">
        <div className="sidebar-profile-details-scroll">
          <section className="sidebar-bio" aria-label="Personal introduction">
            <p>
              I&apos;m a recent grad from NYU studying digital products design and design business
              management.
            </p>
            <p>
              I believe design deserves care and intention, whether it&apos;s shaping digital
              experiences or making everyday life a little better.
            </p>
            <div className="sidebar-bio-links">
              <p className="sidebar-bio-link-row">
                <span>Check out my</span>
                <button type="button" onClick={() => onNavigate('playground')}>
                  side quests
                </button>
              </p>
              <p className="sidebar-bio-link-row">
                <span>Learn more</span>
                <button type="button" onClick={() => onNavigate('About Me')}>
                  about me
                </button>
              </p>
            </div>
          </section>

          <nav className="sidebar-social-links" aria-label="Contact and social links">
            <a
              className="sidebar-social-link"
              href="https://www.linkedin.com/in/cherwang0310/"
              target="_blank"
              rel="noreferrer"
              aria-label="Cher on LinkedIn"
              title="LinkedIn"
            >
              <Linkedin aria-hidden="true" />
            </a>
            <a
              className="sidebar-social-link"
              href="mailto:cherwang5200@gmail.com"
              aria-label="Email Cher"
              title="Email"
            >
              <Mail aria-hidden="true" />
            </a>
            <a
              className="sidebar-social-link"
              href="/resume.pdf"
              download
              aria-label="Download Cher's resume"
              title="Resume"
            >
              <FileText aria-hidden="true" />
            </a>
          </nav>

          <ul className="sidebar-experience" aria-label="Work experience">
            <li className="is-current">Product designer at Dick&apos;s Sporting Goods</li>
            <li>Design Associate at IBM</li>
          </ul>
        </div>
        <ContactNote variant="sidebar" />
      </div>
    </div>
  )
}

export default UserProfile
