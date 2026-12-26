import portrait from '@/assets/images/portrait/headshot.png'
import type { Profile } from './types'

/** CONTENT_SCHEMA §2 — [R] master resume of 27 Dec 2026, [S] live site; D14. Title and availability per owner 2026-12-21. */
export const profile = {
  name: 'Mohd Shahrukh',
  title: 'Frontend Engineer',
  location: 'Bangalore, Karnataka, India',
  heroLocationLine: 'Based in Bangalore, Karnataka, India. Open to relocation.',
  summary:
    'Frontend Engineer with 6+ years of experience, including 4 years of React.js, building fintech and enterprise web applications. At AltInvest, built investor onboarding, KYC, SSO and compliance journeys for a SEBI-regulated SM REIT platform using React.js, Next.js, TypeScript, Redux Toolkit and REST APIs, with reusable components and separate layers for data models, API services and views. Reviewed PRs and mentored junior developers. Also built and launched TickRight, an AI tool that compares resumes with job descriptions. Available to join immediately.',
  yearsOfExperience: '6+',
  portrait: { src: portrait, alt: 'Portrait of Mohd Shahrukh' },
} as const satisfies Profile
