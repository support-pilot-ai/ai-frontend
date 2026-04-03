import { describe, expect, it } from 'vitest'
import { parseContactPayload } from '@/lib/contact-schema'

describe('parseContactPayload', () => {
  it('accepts minimal valid payload', () => {
    const r = parseContactPayload({
      name: 'Ana',
      email: 'ana@example.com',
      website: '',
    })
    expect(r.success).toBe(true)
  })

  it('rejects invalid email', () => {
    const r = parseContactPayload({
      name: 'Ana',
      email: 'not-an-email',
    })
    expect(r.success).toBe(false)
  })

  it('rejects empty name', () => {
    const r = parseContactPayload({
      name: '   ',
      email: 'a@b.co',
    })
    expect(r.success).toBe(false)
  })

  it('accepts optional company and message', () => {
    const r = parseContactPayload({
      name: 'Ana',
      email: 'ana@example.com',
      company: 'Firma d.o.o.',
      message: 'Pitanje o automatizaciji.',
      website: undefined,
    })
    expect(r.success).toBe(true)
    if (r.success) {
      expect(r.data.company).toBe('Firma d.o.o.')
    }
  })
})
