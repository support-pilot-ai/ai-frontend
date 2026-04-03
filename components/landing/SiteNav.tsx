'use client'

import { useCallback, useEffect, useState } from 'react'
import Link from 'next/link'
import { site } from '@/lib/site-config'

export function SiteNav() {
  const [scrolled, setScrolled] = useState(false)
  const [open, setOpen] = useState(false)

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 50)
    onScroll()
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  const close = useCallback(() => setOpen(false), [])

  useEffect(() => {
    if (open) document.body.style.overflow = 'hidden'
    else document.body.style.overflow = ''
    return () => {
      document.body.style.overflow = ''
    }
  }, [open])

  const navClass = `nav${scrolled ? ' nav--scrolled' : ''}`.trim()

  return (
    <>
      <nav className={navClass} aria-label="Glavna navigacija">
        <Link href="/" className="logo" onClick={close}>
          <span>{site.brand.accentPart}</span>
          {site.brand.restName}
        </Link>

        <ul className="nav-links">
          {site.nav.map((item) => (
            <li key={item.href}>
              <Link href={item.href}>{item.label}</Link>
            </li>
          ))}
          <li>
            <Link href={site.navCta.href} className="nav-cta">
              {site.navCta.label}
            </Link>
          </li>
        </ul>

        <button
          type="button"
          className={`nav-toggle${open ? ' is-open' : ''}`}
          aria-expanded={open}
          aria-controls="nav-mobile"
          onClick={() => setOpen((v) => !v)}
        >
          <span className="visually-hidden">Meni</span>
          <span className="nav-toggle-icon" aria-hidden>
            <span />
            <span />
            <span />
          </span>
        </button>
      </nav>

      <div
        id="nav-mobile"
        className={`nav-mobile${open ? ' is-open' : ''}`}
        role="dialog"
        aria-modal="true"
        aria-label="Meni"
        hidden={!open}
      >
        {site.nav.map((item) => (
          <Link key={item.href} href={item.href} onClick={close}>
            {item.label}
          </Link>
        ))}
        <Link href={site.navCta.href} className="nav-cta" onClick={close}>
          {site.navCta.label}
        </Link>
      </div>
    </>
  )
}
