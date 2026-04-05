import type { Metadata } from 'next'
import Link from 'next/link'
import type { ReactNode } from 'react'
import { site } from '@/lib/site-config'

export const metadata: Metadata = {
  title: site.legal.privacyTitle,
  description:
    'Kako obrađujemo osobne podatke kada nas kontaktirate putem web stranice.',
  alternates: { canonical: `${site.seo.url.replace(/\/$/, '')}/privatnost` },
}

function LegalSection({
  index,
  title,
  children,
}: {
  index: number
  title: string
  children: ReactNode
}) {
  return (
    <>
      <h2>
        <span className="legal-h2-index">{index}.</span>
        <span className="legal-h2-title">{title}</span>
      </h2>
      {children}
    </>
  )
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
          <LegalSection index={1} title="Ko smo">
            <p>
              Ova stranica je u vlasništvu <strong>{brand}</strong>. Kada nas kontaktirate putem kontakt
              forme ili emaila, voditelj obrade podataka je {brand}.
            </p>
          </LegalSection>

          <LegalSection index={2} title="Koje podatke prikupljamo">
            <p>
              Putem kontakt forme možete unijeti: ime i prezime, email adresu, naziv kompanije i
              poruku. Te podatke šaljete dobrovoljno kako bismo mogli odgovoriti na vaš upit.
            </p>
          </LegalSection>

          <LegalSection index={3} title="Svrha i pravni osnov">
            <p>
              Podatke koristimo isključivo za komunikaciju s vama u vezi vašeg upita i eventualne
              daljnje saradnje. Pravni osnov je vaš pristanak (slanje forme) i legitimni interes da
              odgovorimo na poslovni upit.
            </p>
          </LegalSection>

          <LegalSection index={4} title="Čuvanje i dijeljenje">
            <p>
              Poruke se šalju na našu poslovnu email adresu putem pouzdanog pružatelja usluge
              (transakcijski email). Ne prodajemo vaše podatke trećim stranama. Pristup imaju samo
              ovlaštene osobe u okviru tima.
            </p>
          </LegalSection>

          <LegalSection index={5} title="Rok čuvanja">
            <p>
              Email prepisku čuvamo onoliko dugo koliko je potrebno da obradimo upit i dokumentujemo
              komunikaciju u skladu s poslovnim potrebama, osim ako zakon ne zahtijeva duži rok.
            </p>
          </LegalSection>

          <LegalSection index={6} title="Vaša prava">
            <p>
              U skladu s važećim propisima o zaštiti podataka možete zatražiti uvid, ispravku,
              brisanje ili ograničenje obrade, kao i prigovor. Za zahtjeve se obratite na{' '}
              <a href={`mailto:${email}`}>{email}</a>.
            </p>
          </LegalSection>

          <LegalSection index={7} title="Kolačići i analitika">
            <p>
              Ova jednostavna prezentacijska stranica ne koristi marketinške kolačiće. Ako u budućnosti
              uvedemo analitiku ili kolačiće, ovu politiku ćemo ažurirati i po potrebi zatražiti
              pristanak.
            </p>
          </LegalSection>

          <LegalSection index={8} title="Kontakt">
            <p>
              Za pitanja o privatnosti: <a href={`mailto:${email}`}>{email}</a>.
            </p>
          </LegalSection>
        </article>
      </div>
    </main>
  )
}
