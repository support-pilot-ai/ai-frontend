import Link from 'next/link'
import { site } from '@/lib/site-config'

export function SiteFooter() {
  const f = site.footer
  const brand = site.brand
  return (
    <footer>
      <div className="footer-inner">
        <Link href="/" className="footer-logo">
          <span>{brand.accentPart}</span>
          {brand.restName}
        </Link>
        <span className="footer-copy">
          © {f.year} {brand.name} · {f.line}
        </span>
        <nav className="footer-links" aria-label="Podnožje">
          {f.links.map((l) => (
            <Link key={l.href} href={l.href}>
              {l.label}
            </Link>
          ))}
        </nav>
      </div>
    </footer>
  )
}
