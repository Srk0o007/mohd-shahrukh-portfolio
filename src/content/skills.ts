import type { SkillGroup } from './types'

/** CONTENT_SCHEMA §7 — [R] master resume of 27 Dec 2026, verbatim; no proficiency values (D5). */
export const skillGroups: readonly SkillGroup[] = [
  {
    label: 'Languages',
    skills: ['JavaScript (ES6+)', 'TypeScript', 'HTML5', 'CSS3'],
  },
  {
    label: 'React & State',
    skills: [
      'React.js',
      'Next.js (App Router, SSR, SSG)',
      'Redux Toolkit',
      'React Query / TanStack Query',
      'Context API',
    ],
  },
  {
    label: 'Architecture & APIs',
    skills: [
      'Component libraries',
      'design systems',
      'layered architecture',
      'REST APIs',
      'request deduplication',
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
    label: 'Testing',
    skills: [
      'Jest',
      'React Testing Library',
      'Vitest',
      'Playwright (E2E, API and authentication-flow tests)',
    ],
  },
  {
    label: 'Performance & Accessibility',
    skills: [
      'Lighthouse',
      'Core Web Vitals',
      'WCAG 2.1 AA',
      'ARIA',
      'keyboard and screen-reader support',
    ],
  },
  {
    label: 'Security',
    skills: [
      'SSO',
      'OAuth 2.0 (PKCE)',
      'token lifecycle',
      'session management',
      'API rate limiting',
    ],
  },
  {
    label: 'AI',
    skills: [
      'OpenAI API',
      'structured output validation',
      'rule-based output checks',
      'Claude Code',
      'Codex',
    ],
  },
  {
    label: 'Build & Tools',
    skills: [
      'Vite',
      'npm',
      'Git (branching, pull requests, code reviews)',
      'GitHub/GitLab/Bitbucket',
      'CI/CD pipelines',
      'Docker',
      'AWS S3',
      'CloudFront',
      'Vercel',
      'Figma',
    ],
  },
]
