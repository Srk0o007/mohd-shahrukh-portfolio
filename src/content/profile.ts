import portrait from '@/assets/images/portrait/headshot.png'
import type { Profile } from './types'

/** CONTENT_SCHEMA §2 — [R] resume of 21 Dec 2026, [S] live site; D14. Title and availability per owner 2026-12-21. */
export const profile = {
  name: 'Mohd Shahrukh',
  title: 'Frontend Engineer',
  location: 'Bangalore, Karnataka, India',
  heroLocationLine: 'Based in Bangalore, Karnataka, India. Open to relocation.',
  summary:
    'Frontend Engineer with 6+ years of experience, including 4 years of React.js, developing fintech and enterprise web applications. Most recently built investor onboarding, KYC, SSO and compliance journeys for a SEBI-regulated SM REIT platform using React.js, Next.js, TypeScript, Redux Toolkit, React Query and REST APIs. Writes typed, reusable components with separate layers for data models, API services and views. Reviews PRs and mentors junior developers. Available to join immediately.',
  yearsOfExperience: '6+',
  portrait: { src: portrait, alt: 'Portrait of Mohd Shahrukh' },
} as const satisfies Profile
