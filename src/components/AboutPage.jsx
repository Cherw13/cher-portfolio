import { useState } from 'react'
import { ChevronLeft, ChevronRight } from 'lucide-react'
import '../styles/about-page.css'

const experienceCards = [
  {
    title: 'HackNYU',
    description: 'NYU’s largest annual hackathon community',
    image: '/images/hacknyu-card.png',
    imageAlt: 'HackNYU event materials displayed on a table',
    roles: ['Design and Marketing Lead', 'Product Designer'],
  },
  {
    title: 'IBM Accelerate',
    description: 'Prediction engines for beauty startup',
    image: '/images/ibm-accelerate-card.png',
    imageAlt: 'A virtual IBM Accelerate group session',
    roles: ['Design Accelerate Participant', 'Contributor on Open Liberty Open Source Project'],
  },
  {
    title: 'IDM Design Lab',
    description: 'Design Lab for Integrated Design & Media students',
    image: '/images/idm-design-lab-card.png',
    imageAlt: 'IDM Design Lab shirt and student-made class keepsake',
    roles: ['Design Lab Assistant', '3D printer, Risograph, Laser cutter'],
  },
]

const photos = [
  {
    src: '/images/about-carousel-01.jpg',
    alt: 'Cher celebrating her NYU graduation',
  },
  {
    src: '/images/about-carousel-07.jpg',
    alt: 'Cher and her HackNYU teammates at their event table',
  },
  {
    src: '/images/about-carousel-08.jpg',
    alt: 'Cher with her HackNYU team',
  },
  {
    src: '/images/about-carousel-02.jpg',
    alt: 'Cher sharing her Oh My Cat project at a showcase',
  },
  {
    src: '/images/about-carousel-03.jpg',
    alt: 'Cher’s orange cat at home',
  },
  {
    src: '/images/about-carousel-05.jpg',
    alt: 'Cher and a friend holding photobooth pictures',
  },
  {
    src: '/images/about-carousel-06.jpg',
    alt: 'Cher working on her laptop at a cafe',
  },
]

function AboutPage() {
  const [activePhotoIndex, setActivePhotoIndex] = useState(0)
  const activePhoto = photos[activePhotoIndex]

  const showPreviousPhoto = () => {
    setActivePhotoIndex((index) => (index - 1 + photos.length) % photos.length)
  }

  const showNextPhoto = () => {
    setActivePhotoIndex((index) => (index + 1) % photos.length)
  }

  return (
    <section className="about-page" aria-label="About Cher">
      <div className="about-layout">
        <div className="about-story-copy">
          <h2 className="about-story-title">At heart, I’m a consumer first.</h2>
          <div className="about-story-body">
            <p>
              Growing up in New York City, I was always surrounded by entertainment, media, and
              experiences of all kinds. I loved being part of it all, but I was also curious about
              what made certain experiences so memorable and how they shaped the way people
              interacted with the world around them.
            </p>
            <p>
              Creativity was always part of my life, too. From designing yearbook graphics for my
              graduating class to spending my free time making arts and crafts, I found joy in
              creating things for others.
            </p>
            <p>
              When I discovered user experience design in college, everything started to click. It
              felt like a natural extension of what I had always loved doing, but with a deeper
              purpose: understanding people and shaping the experiences they interact with every
              day.
            </p>
            <p>
              I went on to earn my degree in Digital Product Design at NYU, with a minor in Design
              Management. Today, I design retail technology experiences at DICK’S Sporting Goods.
            </p>
            <p>
              Having worked in both startups and large enterprises, I’ve come to believe that great
              products begin with understanding the person on the other side of the screen.
            </p>
            <p>
              And looking back,{' '}
              <strong>being a consumer first might have been my best training as a designer.</strong>
            </p>
          </div>
        </div>

        <section
          className="about-carousel"
          role="region"
          aria-label="Personal photo carousel"
          aria-roledescription="carousel"
        >
          <div className="about-carousel-frame">
            <img
              key={activePhoto.src}
              className="about-carousel-image"
              src={activePhoto.src}
              alt={activePhoto.alt}
              decoding="async"
            />
          </div>
          <div className="about-carousel-controls">
            <span className="about-carousel-count" aria-live="polite">
              {String(activePhotoIndex + 1).padStart(2, '0')} /{' '}
              {String(photos.length).padStart(2, '0')}
            </span>
            <div className="about-carousel-buttons">
              <button
                className="about-carousel-button"
                type="button"
                aria-label="Previous photo"
                onClick={showPreviousPhoto}
              >
                <ChevronLeft aria-hidden="true" />
              </button>
              <button
                className="about-carousel-button"
                type="button"
                aria-label="Next photo"
                onClick={showNextPhoto}
              >
                <ChevronRight aria-hidden="true" />
              </button>
            </div>
          </div>
        </section>
      </div>

      <div className="about-experience-grid" aria-label="Experience and community">
        {experienceCards.map((card) => (
          <article className="about-experience-card" key={card.title}>
            <h3 className="about-experience-title">{card.title}</h3>
            <p className="about-experience-description">{card.description}</p>
            <div className="about-experience-image">
              <img src={card.image} alt={card.imageAlt} loading="lazy" decoding="async" />
            </div>
            <ul className="about-experience-roles">
              {card.roles.map((role) => (
                <li key={role}>{role}</li>
              ))}
            </ul>
          </article>
        ))}
      </div>
    </section>
  )
}

export default AboutPage
