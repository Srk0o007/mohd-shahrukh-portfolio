import { render, screen, within } from '@testing-library/react'
import { describe, expect, it } from 'vitest'
import { skillGroups } from '@/content'
import { Certifications } from './Certifications'
import { Skills } from './Skills'

describe('04 — Skills (FR-RES-03, D5, Phase 11.5)', () => {
  it('is a labelled region with the numbered eyebrow', () => {
    render(<Skills />)
    expect(screen.getByRole('region', { name: 'My Skills' })).toHaveAttribute('id', 'skills')
    expect(screen.getByText('04 — Skills')).toBeInTheDocument()
  })

  it('has one tab per group in resume order, with skill counts', () => {
    render(<Skills />)
    const tabs = within(screen.getByRole('tablist', { name: 'Skill groups' })).getAllByRole('tab')
    expect(tabs.map((tab) => tab.textContent)).toEqual(
      skillGroups.map((g, i) => `${String(i + 1).padStart(2, '0')}${g.label}${g.skills.length}`),
    )
    expect(screen.getByText('50 skills · 9 groups')).toBeInTheDocument()
  })

  it('lists every skill in a plain list per group for assistive technology', () => {
    render(<Skills />)
    for (const group of skillGroups) {
      const heading = screen.getByRole('heading', { level: 3, name: group.label, hidden: true })
      const list = heading.parentElement?.querySelector('ul') as HTMLElement
      expect(
        within(list)
          .getAllByRole('listitem', { hidden: true })
          .map((li) => li.textContent),
      ).toEqual([...group.skills])
    }
  })

  it('hides the decorative code view and the ticker from assistive technology', () => {
    const { container } = render(<Skills />)
    const pres = container.querySelectorAll('pre')
    expect(pres).toHaveLength(9)
    for (const pre of pres) expect(pre).toHaveAttribute('aria-hidden', 'true')
    expect(container.querySelector('.ticker')).toHaveAttribute('aria-hidden', 'true')
  })

  it('renders each group as a TypeScript constant', () => {
    const { container } = render(<Skills />)
    const testing = container.querySelectorAll('pre')[4]?.textContent ?? ''
    expect(testing).toContain('export const testing = [')
    expect(testing).toContain("'React Testing Library',")
    expect(testing).toContain('] as const')
  })

  it('shows no percentages (D5)', () => {
    const { container } = render(<Skills />)
    expect(container.textContent).not.toMatch(/\d+%/)
  })
})

describe('06 — Certifications (FR-RES-04, owner decision 2026-12-21)', () => {
  it('lists the resume certification with its issuer', () => {
    render(<Certifications />)
    expect(screen.getByRole('region', { name: 'Certifications' })).toHaveAttribute(
      'id',
      'certifications',
    )
    expect(screen.getByText('06 — Certifications')).toBeInTheDocument()
    expect(screen.getAllByRole('heading', { level: 3 }).map((h) => h.textContent)).toEqual([
      'IBM Full Stack Software Developer',
    ])
    expect(screen.getByText('IBM / Coursera')).toBeInTheDocument()
    expect(screen.getByText('Professional Certificate')).toBeInTheDocument()
    expect(screen.queryByText('Udemy')).toBeNull()
  })

  it('does not show the dropped courses or any invented dates or links', () => {
    const { container } = render(<Certifications />)
    expect(container.textContent).not.toMatch(/SCSS|Udemy/)
    expect(container.querySelector('a')).toBeNull()
    expect(container.textContent).not.toMatch(/\b(19|20)\d{2}\b/)
  })
})
