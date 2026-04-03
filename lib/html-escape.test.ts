import { describe, expect, it } from 'vitest'
import { escapeHtml } from '@/lib/html-escape'

describe('escapeHtml', () => {
  it('escapes HTML special characters', () => {
    expect(escapeHtml('<script>')).toBe('&lt;script&gt;')
    expect(escapeHtml('a & b')).toBe('a &amp; b')
    expect(escapeHtml(`"'`)).toBe('&quot;&#039;')
  })
})
