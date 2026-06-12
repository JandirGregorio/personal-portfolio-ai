/**
 * Single source of truth for personal content.
 * TODO: replace placeholder bio, links, photo, and "now playing"
 * with your real details.
 */
export const profile = {
  name: 'Jandir Gregorio',
  role: 'Full Stack Software Engineer',
  affiliation: 'Fellow at The Marcy Lab School',
  // Short, punchy hero line.
  tagline: 'I build full-stack web apps that are fast, accessible, and a little bit fun.',
  // Longer hero intro (1–2 sentences).
  intro:
    'Full Stack Software Engineer working across the PERN stack and Python. I care about clean interfaces, thoughtful UX, and shipping things that actually help people.',

  // About section — a couple of friendly paragraphs.
  // TODO: make this your own story.
  bio: [
    "I'm a Full Stack Software Engineer Fellow at The Marcy Lab School, where I've spent the last year going deep on the PERN stack (PostgreSQL, Express, React, Node) and Python. I love the moment a rough idea turns into something people can actually click on.",
    'Outside of code, I’m usually deep in a story-driven RPG (currently Clair Obscur: Expedition 33), sketching UI ideas, or over-engineering a side project for fun. I think the best software is built on curiosity and good teammates.',
  ],

  // Skills shown as chips in About.
  skills: [
    'JavaScript',
    'React',
    'Node.js',
    'Express',
    'PostgreSQL',
    'Python',
    'Vite',
    'HTML & CSS',
    'REST APIs',
    'Git',
  ],

  // Hero stats — keep one playful.
  stats: [
    { value: '1yr', label: 'Marcy Lab fellowship' },
    { value: '10+', label: 'projects shipped' },
    { value: '∞', label: 'cups of coffee' },
  ],

  // "Now playing" tile — a small personality hint (Expedition 33 fan).
  now: {
    label: 'Currently playing',
    title: 'Clair Obscur: Expedition 33',
    detail: 'Act II',
    meta: 'Chasing pictos',
    progress: 0.62, // 0–1, fills the little bar
  },

  // The "Code by" creed (About tile).
  creed: ['Curiosity', 'Craft', 'Community'],

  // Contact + socials. TODO: replace with your real handles.
  email: 'jandir@example.com', // TODO
  socials: [
    { label: 'GitHub', href: 'https://github.com/your-handle', handle: '@your-handle', icon: 'github' }, // TODO
    { label: 'LinkedIn', href: 'https://linkedin.com/in/your-handle', handle: '/in/your-handle', icon: 'linkedin' }, // TODO
    { label: 'Email', href: 'mailto:jandir@example.com', handle: 'jandir@example.com', icon: 'mail' }, // TODO
  ],

  // Optional résumé download. TODO: drop a PDF in /public and set the path.
  resumeUrl: null, // e.g. '/jandir-gregorio-resume.pdf'
}

// Section metadata drives the nav + scroll-spy. The visible label
// is plain (recruiter-friendly); ids are stable anchors.
export const sections = [
  { id: 'home', label: 'Home', index: '00' },
  { id: 'work', label: 'Work', index: '01' },
  { id: 'about', label: 'About', index: '02' },
  { id: 'contact', label: 'Contact', index: '03' },
]
