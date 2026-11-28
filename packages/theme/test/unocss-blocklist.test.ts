import { describe, expect, it } from 'vitest'
import { synraBlocklist } from '../src/unocss/index.js'

describe('synraBlocklist', () => {
  /**
   * 名单里的匹配器有**三种**形态：字符串、正则，以及一个函数（unocss 允许用它做更复杂的判断）。
   * 只处理前两种会让第三种静默地永远不匹配。
   */
  function matches(className: string): boolean {
    return synraBlocklist.some((entry) => {
      const matcher = Array.isArray(entry)
        ? entry[0]
        : entry
      if (typeof matcher === 'string') {
        return matcher === className
      }
      if (matcher instanceof RegExp) {
        return matcher.test(className)
      }
      return matcher(className) === true
    })
  }

  /** 给断言用的可读标签：正则用 source，函数没有名字就写出来。 */
  function labelOf(entry: (typeof synraBlocklist)[number]): string {
    const matcher = Array.isArray(entry)
      ? entry[0]
      : entry
    if (typeof matcher === 'string') {
      return matcher
    }
    return matcher instanceof RegExp
      ? matcher.source
      : '(function)'
  }

  // 正向与**负向**都在这里：只测"这些被拦"会漏掉"那个正则把一切都拦了"，而那种名单会让
  // `synraConfig()` 变成一份用不了的配置。
  it('blocks what it says it blocks, and nothing else', () => {
    const blocked = [
      'uppercase',
      'tracking-wide',
      'ml-4',
      'pr-2',
      'text-left',
      'text-right',
      'bg-[#fff]',
      'text-[#22d3ee]',
      'border-[#000]',
      'z-[99]',
      'rounded-[12px]',
      'duration-[600ms]',
      'delay-[100ms]',
      '!p-4',
      'important-p-4',
    ]
    for (const className of blocked) {
      expect(matches(className), `${className} 应该被拦`).toBe(true)
    }

    const allowed = [
      'ms-4',
      'me-2',
      'ps-3',
      'pe-1',
      'text-start',
      'text-end',
      'bg-surface',
      'text-primary-ink',
      'border-line',
      'z-modal',
      'rounded-surface',
      'duration-base',
      'bg-glass',
      'backdrop-blur-synra',
      'shadow-glow',
      'focusable',
    ]
    for (const className of allowed) {
      expect(matches(className), `${className} 不该被拦`).toBe(false)
    }
  })

  it('carries a message on every entry, so the fix is named', () => {
    for (const entry of synraBlocklist) {
      expect(Array.isArray(entry), labelOf(entry)).toBe(true)
      const meta = Array.isArray(entry)
        ? entry[1]
        : undefined
      expect(meta?.message, labelOf(entry)).toBeTruthy()
    }
  })
})
