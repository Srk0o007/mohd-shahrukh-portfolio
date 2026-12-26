import { describe, expect, it } from 'vitest'
import { isNearViewport, parallaxOffset, staggerDelay } from './math'

const desktop = { width: 1440, height: 900 }
const phone = { width: 390, height: 844 }

describe('parallaxOffset', () => {
  it('is zero when the parent is centred in the viewport', () => {
    expect(parallaxOffset({ top: 350, height: 200 }, desktop, 0.18)).toBe(0)
  })

  it('scales the distance from the centre by the speed', () => {
    // Parent centre 550, viewport centre 450 → 100 px × 0.2
    expect(parallaxOffset({ top: 450, height: 200 }, desktop, 0.2)).toBeCloseTo(20)
    expect(parallaxOffset({ top: 250, height: 200 }, desktop, 0.2)).toBeCloseTo(-20)
  })

  it('moves at 35 % on phones', () => {
    // Parent centre 522, viewport centre 422 → 100 px × 0.2 × 0.35
    expect(parallaxOffset({ top: 422, height: 200 }, phone, 0.2)).toBeCloseTo(7)
  })

  it('ignores a missing or invalid speed', () => {
    expect(parallaxOffset({ top: 900, height: 200 }, desktop, Number.NaN)).toBe(0)
  })
})

describe('isNearViewport', () => {
  it('keeps boxes within 200 px of the viewport', () => {
    expect(isNearViewport({ top: 100, bottom: 400 }, 900)).toBe(true)
    expect(isNearViewport({ top: -500, bottom: -150 }, 900)).toBe(true)
    expect(isNearViewport({ top: 1050, bottom: 1400 }, 900)).toBe(true)
  })

  it('skips boxes far outside it', () => {
    expect(isNearViewport({ top: -800, bottom: -201 }, 900)).toBe(false)
    expect(isNearViewport({ top: 1101, bottom: 1500 }, 900)).toBe(false)
  })
})

describe('staggerDelay', () => {
  it('adds 90 ms per sibling, capped at five steps', () => {
    expect(staggerDelay(0)).toBe(0)
    expect(staggerDelay(2)).toBe(180)
    expect(staggerDelay(5)).toBe(450)
    expect(staggerDelay(12)).toBe(450)
  })

  it('treats a negative index as the first sibling', () => {
    expect(staggerDelay(-1)).toBe(0)
  })
})
