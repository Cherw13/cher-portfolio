import { useState } from 'react'
import { FileText, Linkedin, Mail } from 'lucide-react'
import ContactNote from './ContactNote'
import ProjectDetails from './ProjectDetails'
import projects from '../data/projects'

const majors = [
  {
    name: 'Integrated Design & Media',
    color: '#2563eb',
    url: 'https://engineering.nyu.edu/academics/programs/integrated-design-media-ms',
  },
  {
    name: 'Technology Management Design',
    color: '#ff98a1',
    url: 'http://bulletin.engineering.nyu.edu/preview_program.php?catoid=17&poid=5019&returnto=1374',
  },
]

const skills = [
  'Design Strategy',
  'UX design',
  'UX Research',
  'Design Systems',
  'Service Design',
  '0-1 Product',
  'AI prototyping',
  'AI Workflow & Design',
]

function AboutDetails() {
  return (
    <div className="sidebar-bio sidebar-about">
      <section aria-label="Education">
        <div className="sidebar-education-heading">
          <h3>Education</h3>
          <span className="sidebar-chip">New York University</span>
          <time dateTime="2026-05">May 2026</time>
        </div>
        <ul className="sidebar-majors">
          {majors.map((major) => (
            <li key={major.name} style={{ '--major-color': major.color }}>
              Majored in{' '}
              <a
                className="sidebar-major-link"
                href={major.url}
                target="_blank"
                rel="noreferrer"
              >
                {major.name}
              </a>
            </li>
          ))}
        </ul>
      </section>
      <section aria-label="Skills">
        <h3>Skills</h3>
        <ul className="sidebar-skills">
          {skills.map((skill) => (
            <li className="sidebar-chip" key={skill}>{skill}</li>
          ))}
        </ul>
      </section>
    </div>
  )
}

function UserProfile({ activePage, onNavigate }) {
  const isAboutPage = activePage === 'About Me'
  const project = projects.find(({ id }) => id === activePage)
  const isCaseStudy = Boolean(project?.caseStudy)
  const [avatarClicked, setAvatarClicked] = useState(false)

  return (
    <div className="sidebar-profile-content">
      <section className="profile-introduction" aria-label="About Cher">
        <h2 className="profile-name">Cher Wang</h2>
        {project?.mascotSrc ? (
          <img
            className="profile-mascot"
            src={project.mascotSrc}
            alt="Cher's mascot in a DSG basketball jersey and cap, holding a basketball"
          />
        ) : (
          <>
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
          </>
        )}
      </section>

      <div className="sidebar-profile-details">
        <div className="sidebar-profile-details-scroll">
          {isAboutPage ? (
            <AboutDetails />
          ) : isCaseStudy ? (
            <ProjectDetails key={project.id} project={project} />
          ) : (
            <>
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
            </>
          )}
        </div>
        {!isAboutPage && !isCaseStudy && <ContactNote variant="sidebar" />}
      </div>
    </div>
  )
}

export default UserProfile
