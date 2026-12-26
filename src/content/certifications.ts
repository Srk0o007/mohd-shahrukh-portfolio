import type { Certification } from './types'

/** CONTENT_SCHEMA §8 — [R] master resume of 27 Dec 2026 (owner decision: match it exactly); no dates or URLs. */
export const certifications = [
  {
    name: 'IBM Full Stack Software Developer',
    issuer: 'IBM / Coursera',
    credentialType: 'Professional Certificate',
  },
] as const satisfies readonly Certification[]
