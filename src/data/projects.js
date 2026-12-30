const dsgMascot = '/images/character-dsg.png'

export const projectSections = [
  { id: 'context', title: 'The Context' },
  { id: 'problem', title: 'The Problem' },
  { id: 'solution', title: 'The Solution' },
  { id: 'decisions', title: 'Key Decisions' },
  { id: 'takeaways', title: 'Takeaways' },
  { id: 'team', title: 'The Team' },
]

export const sectionElementId = (id) => `section-${id}`

// Projects with a `caseStudy` get the project side panel and page sections.
// Leave out role, timeline or tools and that label is hidden. Add `summary` (the TL;DR)
// and `metrics` ([{ value, label }]) to replace the "coming soon" placeholders.
// `sections` holds page content keyed by projectSections id: { heading, paragraphs, areas }.
// Give an area an `image` path and `imageAlt`, or `tokens` ([{ icon, name, value }]), to fill
// its box. Images sit centered near the top and run off the bottom edge.
// `passwordGate` hides every section after `after` until the visitor enters `password`.
// `wideCover` fits the 16:9 cover into the wide desktop banner: `scale` is the cover's
// height relative to the banner, `shift` nudges it vertically, and `background` fills the
// sides. The *-wide-bg.jpg files are the covers with their backgrounds mirrored outward.
const projects = [
  {
    id: 'design-system',
    name: "Dick's Sporting Goods Design System",
    category: 'Design System',
    metadata: 'Design System • B2B Retail • 2026',
    videoSrc: '/images/dsg-homefield.mp4',
    poster: '/images/dsg-design-system-cover.png',
    mascotSrc: dsgMascot,
    wideCover: { background: '#90e975', scale: 1 },
    caseStudy: {
      role: 'Product Designer',
      timeline: 'June - Dec 2026',
      tools: 'Figma',
      summary:
        'I evolved DSG’s Core Design system by refining reusable components and documentation, aligning design, engineering, and product teams around scalable standards and good practices.',
      metrics: [
        { value: '300+', label: 'Expanded component variants for greater design flexibility' },
        { value: '5', label: 'teams supported in their space for improved semantic library' },
        { value: '90%', label: 'teams use the core library in their code and design' },
      ],
      passwordGate: { after: 'context', password: 'demo' },
      sections: {
        context: {
          heading: 'Strengthening DSG’s design system to be more scalable, practical, and accessible',
          paragraphs: [
            'DSG’s Core design system provides a shared foundation for building consistent digital experiences across its e-commerce, mobile, and store products.',
            'Throughout my rotation, I worked on translating emerging product team needs into scalable design patterns and clearer usage documentation.',
            'As a Product Designer on the Design System team, I contributed across three areas:',
          ],
          areas: [
            {
              title: 'Semantic Content Framework',
              description:
                'Standardized fulfillment messaging across app and e-commerce through semantic content variables',
              image: '/images/semantic-content-framework.png',
              imageAlt:
                'Fulfillment options for Ship, Free Store Pickup and Same Day Delivery, with Free Store Pickup selected',
            },
            {
              title: 'DSG Core Library',
              description:
                'Refined components, variables, and color tokens to support evolving product context',
              tokens: [
                { icon: 'variable', name: 'Token size', value: '64 px' },
                { icon: 'type', name: 'Large size', value: '96 px' },
              ],
            },
            {
              title: 'Documentation Experience',
              description:
                'Turn component and asset specifications into intuitive documentation for designers, engineers, and product teams',
              image: '/images/documentation-experience.png',
              imageAlt: 'Data Visualization documentation page with color pairing guidance and sample charts',
            },
          ],
        },
      },
    },
  },
  {
    id: 'coach-connect',
    name: 'Coach Connect',
    category: 'Coach Connect',
    metadata: 'Coach Connect • B2B Retail • 2026',
    videoSrc: '/images/coach-connect.mp4',
    wideCover: { background: 'url(/images/coach-connect-wide-bg.jpg)', scale: 1.52, shift: '1%' },
    mascotSrc: dsgMascot,
    caseStudy: { role: 'Product Designer', timeline: 'June - Dec 2026', tools: 'Figma' },
  },
  {
    id: 'inventory-accessor',
    name: 'Inventory Accessor',
    category: 'Inventory Accessor',
    metadata: 'Inventory Accessor • B2B Retail • 2026',
    videoSrc: '/images/inventory-accessor.mp4',
    wideCover: { background: 'url(/images/inventory-accessor-wide-bg.jpg)', scale: 1.2, shift: '-3%' },
    mascotSrc: dsgMascot,
    caseStudy: { role: 'Product Designer', timeline: 'June - Dec 2026', tools: 'Figma' },
  },
  {
    id: 'hacknyu',
    name: 'HackNYU 2025',
    category: 'Hackathon',
    metadata: 'HackNYU • Event Design • 2025',
    imageSrc: '/images/hacknyu-cover.jpg',
    wideCover: { scale: 1.8 },
    caseStudy: { timeline: '2025' },
  },
  {
    id: 'medical-anywhere',
    name: 'Medical Anywhere',
    category: 'Healthcare',
    metadata: 'Amazon One Medical • Healthcare • 2025',
    imageSrc: '/images/medical-anywhere-cover.jpg',
    wideCover: { background: 'url(/images/medical-anywhere-wide-bg.jpg)', scale: 1.37 },
    caseStudy: { timeline: '2025' },
  },
  {
    id: 'playground',
    name: 'Playground',
    category: 'Playground',
    metadata: 'Playground • Experiments',
    coverText: 'Playground',
  },
]

export default projects
