import type { Metadata } from 'next'
import Link from 'next/link'
import { site } from '@/lib/site-config'

export const metadata: Metadata = {
  title: site.legal.privacyTitle,
  description:
    'Kako obrađujemo osobne podatke kada nas kontaktirate putem web stranice.',
  alternates: { canonical: `${site.seo.url.replace(/\/$/, '')}/privatnost` },
}

export default function PrivacyPage() {
  const email = site.ctaSection.email
  const brand = site.brand.name

  return (
    <main className="legal-page">
      <div className="legal-inner">
        <Link href="/" className="legal-back">
          ← Nazad na početnu
        </Link>
        <h1>{site.legal.privacyTitle}</h1>
        <p className="legal-updated">Posljednja izmjena: travanj 2026.</p>

        <article className="legal-body">
          <h2>1. Ko smo</h2>
          <p>
            Ova stranica je u vlasništvu <strong>{brand}</strong>. Kada nas kontaktirate putem kontakt
            forme ili emaila, voditelj obrade podataka je {brand}.
          </p>

          <h2>2. Koje podatke prikupljamo</h2>
          <p>
            Putem kontakt forme možete unijeti: ime i prezime, email adresu, naziv kompanije i
            poruku. Te podatke šaljete dobrovoljno kako bismo mogli odgovoriti na vaš upit.
          </p>

          <h2>3. Svrha i pravni osnov</h2>
          <p>
            Podatke koristimo isključivo za komunikaciju s vama u vezi vašeg upita i eventualne
            daljnje saradnje. Pravni osnov je vaš pristanak (slanje forme) i legitimni interes da
            odgovorimo na poslovni upit.
          </p>

          <h2>4. Čuvanje i dijeljenje</h2>
          <p>
            Poruke se šalju na našu poslovnu email adresu putem pouzdanog pružatelja usluge
            (transakcijski email). Ne prodajemo vaše podatke trećim stranama. Pristup imaju samo
            ovlaštene osobe u okviru tima.
          </p>

          <h2>5. Rok čuvanja</h2>
          <p>
            Email prepisku čuvamo onoliko dugo koliko je potrebno da obradimo upit i dokumentujemo
            komunikaciju u skladu s poslovnim potrebama, osim ako zakon ne zahtijeva duži rok.
          </p>

          <h2>6. Vaša prava</h2>
          <p>
            U skladu s važećim propisima o zaštiti podataka možete zatražiti uvid, ispravku,
            brisanje ili ograničenje obrade, kao i prigovor. Za zahtjeve se obratite na{' '}
            <a href={`mailto:${email}`}>{email}</a>.
          </p>

          <h2>7. Kolačići i analitika</h2>
          <p>
            Ova jednostavna prezentacijska stranica ne koristi marketinške kolačiće. Ako u budućnosti
            uvedemo analitiku ili kolačiće, ovu politiku ćemo ažurirati i po potrebi zatražiti
            pristanak.
          </p>

          <h2>8. Kontakt</h2>
          <p>
            Za pitanja o privatnosti: <a href={`mailto:${email}`}>{email}</a>.
          </p>
        </article>
      </div>
    </main>
  )
}
