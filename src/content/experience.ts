import type { Experience } from './types'

/**
 * CONTENT_SCHEMA §6 — [R] master resume of 27 Dec 2026, verbatim; newest first; D1 (no "Present").
 * AltInvest opens with the resume's four AltInvest "Key highlights" (shown while collapsed), then its
 * ten role bullets. The fifth key highlight is TickRight, which is in projects.ts.
 */
export const experience = [
  {
    id: 'altinvest',
    company: 'AltInvest Online Platform',
    companyNote: 'formerly PropShare',
    role: 'Software Development Engineer',
    location: 'Bangalore',
    start: '2024-05',
    end: '2026-10',
    tagline: "India's SEBI-regulated SM REIT investment platform",
    highlights: [
      'Shipped Next.js and TypeScript features for 50,000+ registered investors on a regulated investing platform.',
      'Reduced an API workflow from about 110 seconds to 2–3 seconds, and image assets from 15–30 MB to 300–400 KB across multiple AltInvest websites.',
      'Fixed 150+ WCAG 2.1 AA accessibility issues across critical investor journeys.',
      'Audited all 87 components of the in-house design system, testing each one and logging issues by severity.',
      'Built investor-facing features in Next.js and TypeScript with React.js, Redux Toolkit and React Query, using reusable typed components and shared API services.',
      'Reduced an API-dependent workflow from about 110 seconds to 2–3 seconds by removing duplicate requests, parallelising calls and fixing race conditions.',
      'Audited all 87 components of the in-house Radix-based React and TypeScript design system for props, conditions and validations, then guided juniors on fixes and reviewed, tested and approved their PRs.',
      'Fixed 150+ WCAG 2.1 AA issues across investor journeys, and checked new features for performance, error handling, correct props and edge cases such as keyboard access, screen readers and OTP paste.',
      'Delivered the Single Sign-On (SSO) module with token lifecycle, session expiry, protected redirects and error recovery.',
      'Owned multi-step onboarding, taxation resubmission, disclosures and payment flows for resident and NRI investors.',
      'Integrated the Digio video-KYC SDK with async verification states, session polling and fallbacks for failed attempts, and shipped document-signing and consent-capture flows with signature tracking and audit trails.',
      'Set up the component architecture for the compliance document upload module with reusable React components.',
      'Reduced image assets from 15–30 MB to 300–400 KB across multiple websites through compression and resizing.',
      'Wrote Jest and React Testing Library unit and component tests, and Playwright E2E and API tests for SSO, onboarding, vKYC and e-sign, covering Google, mobile OTP and email-password sign-in.',
    ],
  },
  {
    id: 'brandsystems',
    company: 'BrandSystems India Pvt. Ltd.',
    role: 'Web Developer',
    location: 'Bangalore',
    start: '2021-12',
    end: '2024-04',
    tagline: 'Marketing resource management platform for campaigns, digital assets and approvals',
    highlights: [
      'Built React.js features for LAM and MARCOM on an ASP.NET (C#) and SQL Server stack.',
      'Built the frontend of LAM, a multi-channel campaign-management platform, including the user profile and card modules, analytics dashboards, scheduling, and charts for impressions, CTR and conversions.',
      'Developed MARCOM, a responsive market-research tool in React.js and Tailwind CSS, from Balsamiq wireframes.',
      'Built frontend features for ProofStudio, a proofing tool where teams review and approve creative assets.',
      'Defined API contracts with backend developers and integrated application workflows.',
    ],
  },
  {
    id: 'sosudatech',
    company: 'SOSUDATECH Pvt. Ltd.',
    role: 'UI/UX Developer',
    location: 'Noida',
    start: '2020-09',
    end: '2021-11',
    highlights: [
      'Delivered 10+ client websites and web apps, from wireframes to production deployment, including sosudatech.com.',
      'Wrote reusable, modular UI components that made later changes faster.',
    ],
  },
] as const satisfies readonly Experience[]
