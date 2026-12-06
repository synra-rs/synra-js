import { readFileSync } from 'node:fs'
import { describe, expect, it } from 'vitest'
import { contrast } from './contrast'

const source = readFileSync(new URL('../styles/palette.css', import.meta.url), 'utf8')
const pairs = [
  ...source.matchAll(/--synra-([\w-]+): var\(--synra-when-light, (#[\da-f]{6})\) var\(--synra-when-dark, (#[\da-f]{6})\);/g),
]
const light = new Map(pairs.map(([, role = '', color = '']) => [role, color]))
const dark = new Map(pairs.map(([, role = '', , color = '']) => [role, color]))

function swatch(palette: Map<string, string>, key: string): string {
  const value = palette.get(key)
  if (value === undefined) {
    throw new Error(`No color declared for --synra-${key}`)
  }
  return value
}

describe.each([
  { mode: 'light', palette: light },
  { mode: 'dark', palette: dark },
])('native controls in $mode appearance', ({ palette }) => {
  it.each([
    'screen',
    'surface',
    'raised',
    'selection',
  ])('keeps labels and focus visible on %s', (background) => {
    for (const role of [
      'ink',
      'ink-dim',
      'primary-ink',
      'ok',
      'warn',
      'danger',
      'offline',
    ]) {
      expect(contrast(swatch(palette, role), swatch(palette, background)), role).toBeGreaterThanOrEqual(4.5)
    }
    for (const role of ['line-strong', 'primary']) {
      expect(contrast(swatch(palette, role), swatch(palette, background)), role).toBeGreaterThanOrEqual(3)
    }
  })

  it.each(['primary', 'primary-deep'])('keeps the action label readable on %s', (background) => {
    expect(contrast(swatch(palette, 'on-primary'), swatch(palette, background))).toBeGreaterThanOrEqual(4.5)
  })
})
