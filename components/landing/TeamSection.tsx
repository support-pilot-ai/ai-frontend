import { FadeIn } from '@/components/landing/FadeIn'
import { site } from '@/lib/site-config'

export function TeamSection() {
  const s = site.teamSection
  return (
    <section className="team" id={s.id} aria-labelledby="team-heading">
      <div className="section-inner">
        <div className="team-layout">
          <div className="team-left">
            <FadeIn>
              <span className="section-tag">{s.tag}</span>
              <h2 id="team-heading">
                {s.titleLines[0]}
                <br />
                {s.titleLines[1]}
              </h2>
              {s.paragraphs.map((p) => (
                <p key={p.slice(0, 40)}>{p}</p>
              ))}
              <p>
                <strong>{s.highlightBold}</strong>
                {s.highlightRest}
              </p>
              <div className="team-values">
                {s.values.map((v) => (
                  <span key={v} className="team-value">
                    {v}
                  </span>
                ))}
              </div>
            </FadeIn>
          </div>
          <div className="team-members">
            <FadeIn staggerIndex={1}>
              {s.members.map((m) => (
                <div key={m.name} className="member-card">
                  <div className="member-avatar">{m.initial}</div>
                  <div className="member-info">
                    <h4>{m.name}</h4>
                    <div className="member-role">{m.role}</div>
                    <p className="member-bio">{m.bio}</p>
                  </div>
                </div>
              ))}
            </FadeIn>
          </div>
        </div>
      </div>
    </section>
  )
}
