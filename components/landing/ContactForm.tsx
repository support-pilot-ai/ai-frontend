'use client'

import Link from 'next/link'
import type { FormEvent } from 'react'
import { useState } from 'react'
import { site } from '@/lib/site-config'

type FormStatus = 'idle' | 'submitting' | 'success' | 'error' | 'config'

export function ContactForm() {
  const c = site.ctaSection
  const [status, setStatus] = useState<FormStatus>('idle')

  async function handleSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault()
    const form = e.currentTarget
    const fd = new FormData(form)

    const payload = {
      name: String(fd.get('name') ?? ''),
      email: String(fd.get('email') ?? ''),
      company: String(fd.get('company') ?? ''),
      message: String(fd.get('message') ?? ''),
      website: String(fd.get('website') ?? ''),
    }

    setStatus('submitting')
    try {
      const res = await fetch('/api/contact', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(payload),
      })

      if (res.status === 503) {
        setStatus('config')
        return
      }
      if (!res.ok) {
        setStatus('error')
        return
      }
      setStatus('success')
      form.reset()
    } catch {
      setStatus('error')
    }
  }

  return (
    <form className="cta-form" onSubmit={handleSubmit}>
      <h3>{c.formTitle}</h3>
      <p>{c.formSubtitle}</p>

      {status === 'success' && (
        <p className="form-feedback form-feedback--success" role="status">
          {c.formSuccess}
        </p>
      )}
      {status === 'error' && (
        <p className="form-feedback form-feedback--error" role="alert">
          {c.formError}
        </p>
      )}
      {status === 'config' && (
        <p className="form-feedback form-feedback--error" role="alert">
          {c.formErrorConfig}
        </p>
      )}

      <div className="form-row">
        <input type="text" name="name" placeholder={c.placeholders.name} autoComplete="name" required />
      </div>
      <div className="form-row">
        <input
          type="email"
          name="email"
          placeholder={c.placeholders.email}
          autoComplete="email"
          required
        />
      </div>
      <div className="form-row">
        <input
          type="text"
          name="company"
          placeholder={c.placeholders.company}
          autoComplete="organization"
        />
      </div>
      <div className="form-row">
        <textarea name="message" rows={3} placeholder={c.placeholders.message} />
      </div>

      {/* Honeypot — ostaviti prazno */}
      <div className="honeypot-field" aria-hidden="true">
        <label htmlFor="contact-website">Website</label>
        <input
          type="text"
          id="contact-website"
          name="website"
          tabIndex={-1}
          autoComplete="off"
        />
      </div>

      <button type="submit" className="form-submit" disabled={status === 'submitting'}>
        {status === 'submitting' ? c.submittingLabel : c.submitLabel}
      </button>

      <p className="form-note">
        {c.privacyNote}{' '}
        <Link href={site.legal.privacyPath}>{c.privacyLinkLabel}</Link>.
        <br />
        {c.emailNotePrefix} <a href={`mailto:${c.email}`}>{c.email}</a>
      </p>
    </form>
  )
}
