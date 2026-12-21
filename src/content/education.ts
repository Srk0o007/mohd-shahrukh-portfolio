import type { Education } from './types'

/**
 * CONTENT_SCHEMA §9 — [R] resume of 21 Dec 2026: B.Tech only (owner decision 2026-12-21,
 * supersedes the three live-site entries of 2026-11-05). Start year from the live site [S].
 */
export const education = [
  {
    degree: 'B.Tech, Electronics & Communication Engineering',
    institution: 'Bipin Tripathi Kumaon Institute of Technology, Dwarahat',
    from: 2016,
    to: 2019,
  },
] as const satisfies readonly Education[]
