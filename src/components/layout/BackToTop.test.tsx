import { act, render, screen } from '@testing-library/react'
import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest'
import { BackToTop } from './BackToTop'

let notify: (...intersecting: boolean[]) => void

beforeEach(() => {
  vi.stubGlobal(
    'IntersectionObserver',
    class {
      constructor(callback: (entries: { isIntersecting: boolean }[]) => void) {
        notify = (...states) =>
          act(() => callback(states.map((isIntersecting) => ({ isIntersecting }))))
      }
      observe() {}
      disconnect() {}
    },
  )
})

afterEach(() => vi.unstubAllGlobals())

describe('BackToTop (FR-INT-05)', () => {
  it('shows once the hero has left the viewport and hides when it returns', () => {
    render(
      <>
        <section id="top" />
        <BackToTop label="Back to top" />
      </>,
    )
    const link = screen.getByLabelText('Back to top')
    notify(true)
    expect(link).toHaveClass('invisible')
    notify(false)
    expect(link).toHaveClass('visible')
    notify(true)
    expect(link).toHaveClass('invisible')
  })

  it('follows the latest state when a busy page delivers several at once', () => {
    render(
      <>
        <section id="top" />
        <BackToTop label="Back to top" />
      </>,
    )
    notify(true, false)
    expect(screen.getByLabelText('Back to top')).toHaveClass('visible')
  })
})
