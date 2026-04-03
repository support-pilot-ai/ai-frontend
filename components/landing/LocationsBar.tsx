import { site } from '@/lib/site-config'

export function LocationsBar() {
  const { label, items } = site.locations
  return (
    <div className="locations-bar">
      <div className="locations-inner">
        <span className="loc-label">{label}</span>
        {items.map((name) => (
          <span key={name} className="loc-item">
            <span className="loc-dot" />
            {name}
          </span>
        ))}
      </div>
    </div>
  )
}
