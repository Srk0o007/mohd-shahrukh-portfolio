import type { Service } from './types'

/** CONTENT_SCHEMA §5 — owner-supplied text (2026-12-27), replacing the live-site copy (D20). */
export const services = [
  {
    title: 'Web Design',
    description: 'I turn wireframes and Figma designs into clean, responsive websites.',
    icon: 'monitor',
  },
  {
    title: 'Frontend Engineering',
    description:
      'I build React.js and Next.js applications with reusable components, REST APIs, and flows such as SSO, video KYC and onboarding.',
    icon: 'pen-ruler',
  },
  {
    title: 'Accessibility',
    description:
      'I find and fix WCAG 2.1 AA issues, including keyboard and screen-reader support. I fixed 150+ of them on a SEBI-regulated investment platform.',
    icon: 'accessibility',
  },
  {
    title: 'Testing',
    description:
      'I write unit, component and end-to-end tests with Jest, React Testing Library and Playwright.',
    icon: 'flask',
  },
] as const satisfies readonly Service[]
