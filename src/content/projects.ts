import approvalSoftwareManagement from '@/assets/images/projects/approval-software-management.png'
import campaignManagement from '@/assets/images/projects/campaign-management.png'
import digitalAssetManagement from '@/assets/images/projects/digital-asset-management.png'
import sosudatech from '@/assets/images/projects/sosudatech.png'
import tickright from '@/assets/images/projects/tickright.png'
import type { Project } from './types'

const INTERNAL_NOTE = 'Internal product — no public link'

/**
 * CONTENT_SCHEMA §10 — TickRight first ([R] master resume of 27 Dec 2026, verbatim), then four of
 * the verified live-site projects in their original order (D10, D11, D16). Owner decisions of
 * 2026-12-27: the six websites without a working link are left out, and so is the resume's
 * portfolio project, because visitors are already on it.
 * The TickRight image is a capture of the live site (27 Dec 2026). The other images are the
 * original live-site files (byte-identical).
 */
export const projects = [
  {
    id: 'tickright',
    title: 'TickRight',
    subtitle: 'Resume and job description matching tool',
    group: 'website',
    image: {
      src: tickright,
      alt: 'Screenshot of a TickRight sample result with a match score and the skill gaps',
    },
    linkStatus: 'live',
    url: 'https://tickright.mohdshahrukh.in/',
    date: 'Dec 2026 – Present',
    stack: [
      'Next.js',
      'TypeScript',
      'Tailwind CSS',
      'Lenis',
      'OpenAI API',
      'Upstash Redis',
      'Vercel',
    ],
    highlights: [
      'Designed, built and launched a web app that compares a resume with a job description, shows the exact resume line behind each matched skill, and gives points only when the resume shows the skill in use.',
      'Used the OpenAI API to read job requirements and judge unclear resume text, with response validation, retries and TypeScript rules to check its answers and calculate the score.',
      'Extracted resume text in the browser with no file upload, and stored no resumes, job descriptions or results in the app.',
      'Implemented Google OAuth 2.0 sign-in with PKCE, and Redis-based rate limiting with a usage quota for each account.',
      'Added unit tests for scoring and Playwright E2E tests, and scored 100 in Lighthouse for performance, accessibility and SEO on both mobile and desktop.',
    ],
  },
  {
    id: 'digital-asset-management',
    title: 'Digital Asset Management',
    subtitle: 'Marketing Resource Management (MRM)',
    group: 'enterprise',
    image: {
      src: digitalAssetManagement,
      alt: 'Blurred screenshot of the Digital Asset Management platform',
      blurred: true,
    },
    linkStatus: 'none',
    note: INTERNAL_NOTE,
  },
  {
    id: 'approval-software-management',
    title: 'Approval Software Management',
    subtitle: 'Collaborate - Approval & Review Workflows',
    group: 'enterprise',
    image: {
      src: approvalSoftwareManagement,
      alt: 'Blurred screenshot of the Approval Software Management (Collaborate) application',
      blurred: true,
    },
    linkStatus: 'none',
    note: INTERNAL_NOTE,
  },
  {
    id: 'campaign-management',
    title: 'Campaign Management',
    subtitle: 'LAM - Campaign Management Software',
    group: 'enterprise',
    image: {
      src: campaignManagement,
      alt: 'Blurred screenshot of the LAM campaign management software',
      blurred: true,
    },
    linkStatus: 'none',
    note: INTERNAL_NOTE,
    relatedExperienceId: 'brandsystems',
  },
  {
    id: 'sosudatech',
    title: 'SOSUDATECH Pvt. Ltd.',
    subtitle: 'Company website',
    group: 'website',
    image: { src: sosudatech, alt: 'Screenshot of the SOSUDATECH Pvt. Ltd. website' },
    linkStatus: 'live',
    url: 'https://www.sosudatech.com/',
    date: 'Nov 2020',
    stack: ['HTML5', 'CSS3', 'JavaScript', 'jQuery', 'Bootstrap 4.5', 'Photoshop'],
  },
] as const satisfies readonly Project[]
