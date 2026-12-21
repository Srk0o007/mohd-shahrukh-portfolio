import type { SkillGroup } from './types'

/** CONTENT_SCHEMA §7 — [R] resume of 21 Dec 2026, verbatim; no proficiency values (D5). */
export const skillGroups = [
  {
    label: 'Languages',
    skills: ['JavaScript (ES6+)', 'TypeScript', 'HTML5', 'CSS3'],
  },
  {
    label: 'React & State Management',
    skills: [
      'React.js (hooks, custom hooks, Context API)',
      'Next.js (App Router, SSR, SSG)',
      'Redux Toolkit (client state)',
      'React Query / TanStack Query (server state, caching, mutations)',
    ],
  },
  {
    label: 'Architecture',
    skills: [
      'Component libraries',
      'design systems',
      'layered architecture (models, services, views)',
    ],
  },
  {
    label: 'API Integration',
    skills: [
      'REST APIs',
      'async request handling',
      'request deduplication',
      'parallel API calls',
      'race-condition fixes',
    ],
  },
  {
    label: 'Security',
    skills: ['SSO', 'token lifecycle', 'session management', 'secure redirects'],
  },
  {
    label: 'Testing',
    skills: ['Jest', 'React Testing Library', 'Vitest', 'Playwright with TypeScript'],
    context: 'Playwright: E2E, API, auth-flow tests, codegen',
  },
  {
    label: 'Performance & Accessibility',
    skills: [
      'Lighthouse',
      'Core Web Vitals',
      'image compression',
      'WCAG 2.1 AA',
      'ARIA',
      'keyboard navigation',
      'screen-reader support',
    ],
  },
  {
    label: 'Styling & UI',
    skills: [
      'CSS Modules',
      'SCSS/SASS',
      'Tailwind CSS',
      'Bootstrap 5',
      'shadcn/ui',
      'Material UI',
      'Radix UI',
    ],
  },
  {
    label: 'Build & Tools',
    skills: [
      'Git',
      'GitHub/GitLab/Bitbucket',
      'Vite',
      'npm',
      'CI/CD pipelines',
      'Docker',
      'AWS S3',
      'CloudFront',
      'Figma',
    ],
  },
  {
    label: 'AI-Assisted Development',
    skills: ['Claude Code', 'Codex'],
    context: 'feature development, test writing and code reviews',
  },
] as const satisfies readonly SkillGroup[]
