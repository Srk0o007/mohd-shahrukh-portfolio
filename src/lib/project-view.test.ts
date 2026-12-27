import { describe, expect, it } from 'vitest'
import { projects } from '@/content'
import { imageFit, toProjectView, type ProjectViewCopy } from './project-view'

const copy: ProjectViewCopy = {
  groupLabels: { enterprise: 'Enterprise product', website: 'Website' },
  linkText: (title) => `Visit ${title} website`,
}
const views = projects.map((p, i) => toProjectView(p, i, copy))
const byId = (id: string) => {
  const view = views.find((v) => v.id === id)
  if (!view) throw new Error(id)
  return view
}

describe('toProjectView (DATA_MODEL §4)', () => {
  it('numbers projects 01–05 in content order', () => {
    expect(views.map((v) => v.index)).toEqual(['01', '02', '03', '04', '05'])
  })

  it('gives only the live projects a link, with descriptive text (FR-PRJ-03)', () => {
    expect(views.filter((v) => v.link).map((v) => v.id)).toEqual(['tickright', 'sosudatech'])
    expect(byId('tickright').link).toEqual({
      href: 'https://tickright.mohdshahrukh.in/',
      text: 'Visit TickRight website',
    })
    expect(byId('sosudatech').link).toEqual({
      href: 'https://www.sosudatech.com/',
      text: 'Visit SOSUDATECH Pvt. Ltd. website',
    })
  })

  it('gives only internal products the note; pending projects get neither (FR-PRJ-04)', () => {
    expect(views.filter((v) => v.note).map((v) => v.id)).toEqual([
      'digital-asset-management',
      'approval-software-management',
      'campaign-management',
    ])
    // No project is pending now, but the state is still supported (FR-PRJ-04).
    const pending = toProjectView(
      {
        id: 'pending-example',
        title: 'Pending example',
        subtitle: 'Example',
        group: 'website',
        image: projects[0].image,
        linkStatus: 'pending',
      },
      0,
      copy,
    )
    expect(pending.link).toBeUndefined()
    expect(pending.note).toBeUndefined()
    expect(pending.meta).toBeUndefined()
  })

  it('shows verified date and stack only where they exist (FR-PRJ-05)', () => {
    expect(views.filter((v) => v.meta).map((v) => v.id)).toEqual(['tickright', 'sosudatech'])
    expect(byId('tickright').meta).toBe(
      'Dec 2026 – Present · Next.js, TypeScript, Tailwind CSS, Lenis, OpenAI API, Upstash Redis, Vercel',
    )
    expect(byId('sosudatech').highlights).toBeUndefined()
    expect(byId('tickright').highlights).toHaveLength(5)
    expect(byId('sosudatech').meta).toBe(
      'Nov 2020 · HTML5, CSS3, JavaScript, jQuery, Bootstrap 4.5, Photoshop',
    )
  })

  it('uses the group label for the category tag', () => {
    expect(byId('campaign-management').groupLabel).toBe('Enterprise product')
    expect(byId('sosudatech').groupLabel).toBe('Website')
  })

  it('keeps titles, subtitles and alt text verbatim from content', () => {
    projects.forEach((p, i) => {
      expect(views[i]?.title).toBe(p.title)
      expect(views[i]?.subtitle).toBe(p.subtitle)
      expect(views[i]?.image.alt).toBe(p.image.alt)
    })
  })
})

describe('imageFit (DS-08)', () => {
  it('covers wide captures and contains near-square ones', () => {
    expect(imageFit({ width: 1600, height: 900 })).toBe('cover')
    expect(imageFit({ width: 1400, height: 1000 })).toBe('cover')
    expect(imageFit({ width: 375, height: 393 })).toBe('contain')
  })
})
