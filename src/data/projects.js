/**
 * Project showcase. The first item with `featured: true` gets the
 * large bento tile; the rest are standard tiles.
 * TODO: replace these placeholders with your real projects,
 * including live links, repos, and cover images in /public.
 */
export const projects = [
  {
    id: 'teamforge',
    featured: true,
    title: 'TeamForge',
    description:
      'A full-stack platform for assembling project teams. Users post roles, browse profiles, and form groups. Built end-to-end on the PERN stack with JWT auth and a normalized Postgres schema.',
    tech: ['React', 'Node.js', 'Express', 'PostgreSQL'],
    repo: 'https://github.com/your-handle/teamforge', // TODO
    live: 'https://teamforge.example.com', // TODO
    accent: '#2563eb',
  },
  {
    id: 'pulse',
    title: 'Pulse',
    description:
      'A habit and goal tracker that visualizes progress over time. React front end, Express API, and a Python service for streak analytics and weekly summaries.',
    tech: ['React', 'Python', 'Express'],
    repo: 'https://github.com/your-handle/pulse', // TODO
    live: null,
    accent: '#0ea5e9',
  },
  {
    id: 'pantry',
    title: 'Pantry',
    description:
      'A recipe manager with ingredient-based search and a meal planner. Focus on a fast, keyboard-friendly UI and an accessible component library.',
    tech: ['React', 'Vite', 'Node.js'],
    repo: 'https://github.com/your-handle/pantry', // TODO
    live: 'https://pantry.example.com', // TODO
    accent: '#f97316',
  },
  {
    id: 'devlog-api',
    title: 'DevLog API',
    description:
      'A RESTful API for a developer journaling app: tagging, full-text search, and rate-limited public endpoints. Documented with OpenAPI and tested with Pytest.',
    tech: ['Python', 'PostgreSQL', 'REST'],
    repo: 'https://github.com/your-handle/devlog-api', // TODO
    live: null,
    accent: '#22c55e',
  },
  {
    id: 'ledger',
    title: 'Ledger',
    description:
      'A personal finance dashboard with budget categories, recurring transactions, and spending charts. PERN stack with a clean, data-dense UI and CSV import.',
    tech: ['React', 'Express', 'PostgreSQL'],
    repo: 'https://github.com/your-handle/ledger', // TODO
    live: 'https://ledger.example.com', // TODO
    accent: '#8b5cf6',
  },
  {
    id: 'snippets',
    title: 'Snippets',
    description:
      'A developer snippet manager with tags, full-text search, and one-click copy. Built with React + Vite on the front end and a lightweight Node API.',
    tech: ['React', 'Vite', 'Node.js'],
    repo: 'https://github.com/your-handle/snippets', // TODO
    live: null,
    accent: '#ec4899',
  },
]
