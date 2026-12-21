import type { Experience } from './types'

/**
 * CONTENT_SCHEMA §6 — [R] resume of 21 Dec 2026, verbatim; newest first; D1 (no "Present").
 * AltInvest opens with the resume's four "Key highlights" (shown while collapsed), then its role bullets.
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
      'Optimised an API workflow from 110 to 2–3 seconds and image assets from 15–30 MB to 300–400 KB.',
      'Fixed 150+ WCAG 2.1 AA accessibility issues across critical investor journeys.',
      'Audited all 87 components of the in-house design system, testing each one and logging issues by severity.',
      'Built investor-facing features with Redux Toolkit for client state, React Query for server state and shared API services.',
      'Owned multi-step onboarding, tax resubmission, disclosure and payment flows for resident and NRI investors.',
      'Delivered the SSO module with token lifecycle, session expiry, protected redirects and error recovery.',
      'Integrated the Digio video-KYC SDK with async verification states, session polling and failure fallbacks.',
      'Shipped document-signing and consent-capture flows with signature tracking and audit trails.',
      'Set up the component architecture for the compliance document upload module.',
      'Checked props, conditions and validations across the Radix-based design system used in the Next.js app, shared findings with juniors, then reviewed, tested and approved their fix PRs.',
      'Resolved accessibility gaps in investor journeys, and checked new features for performance, error handling and edge cases such as keyboard access, screen readers and OTP paste.',
      'Sped up a slow API workflow by removing duplicate requests, parallelising calls and fixing race conditions.',
      'Compressed and resized heavy image assets across multiple AltInvest websites to improve page load.',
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
      'Built React.js frontends for LAM and MARCOM on an ASP.NET (C#) and SQL Server stack.',
      'For LAM, a multi-channel campaign-management platform, developed the user profile and card modules, analytics dashboards, scheduling, and charts for impressions, CTR and conversions.',
      'Turned Balsamiq wireframes into MARCOM, a responsive market-research tool in React.js and Tailwind CSS.',
      'Added frontend features to ProofStudio, a proofing tool where teams review and approve creative assets.',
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
      'Delivered 10+ client websites and web apps, from wireframes to production deployment.',
      'Designed and built the company website sosudatech.com with HTML5, CSS3, jQuery and Bootstrap 4.5.',
      'Converted wireframes into responsive, cross-browser page layouts with consistent spacing and typography.',
      'Wrote modular UI components that made later changes faster.',
    ],
  },
] as const satisfies readonly Experience[]
