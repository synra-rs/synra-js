import { readFileSync } from 'node:fs'
import { describe, expect, it } from 'vitest'
import { contrast } from './contrast'

const source = readFileSync(new URL('../styles/palette.css', import.meta.url), 'utf8')
const [light, dark] = [
  ...source.matchAll(/html:root\s*\{([^}]+)\}/g),
].map(rule =>
  new Map([
    ...String(rule[1]).matchAll(/--synra-([\w-]+):\s*(#[\da-f]{6});/g),
  ].map(match => [
    String(match[1]),
    String(match[2]),
  ])),
)

function swatch(palette: Map<string, string> | undefined, key: string): string {
  const value = palette?.get(key)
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
