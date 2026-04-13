import { ImageResponse } from 'next/og'

export const runtime = 'edge'
export const alt = 'AInžinjering — AI Konsalting i Automatizacija'
export const size = { width: 1200, height: 630 }
export const contentType = 'image/png'

export default function Image() {
  return new ImageResponse(
    (
      <div
        style={{
          background: '#000000',
          width: '100%',
          height: '100%',
          display: 'flex',
          flexDirection: 'column',
          alignItems: 'flex-start',
          justifyContent: 'center',
          padding: '80px',
          fontFamily: 'system-ui, sans-serif',
          position: 'relative',
        }}
      >
        {/* Background glow */}
        <div
          style={{
            position: 'absolute',
            top: -100,
            right: -100,
            width: 600,
            height: 600,
            borderRadius: '50%',
            background: 'radial-gradient(circle, rgba(200,240,96,0.12) 0%, transparent 70%)',
          }}
        />

        {/* Label */}
        <div
          style={{
            color: '#c8f060',
            fontSize: 14,
            letterSpacing: '3px',
            textTransform: 'uppercase',
            marginBottom: 28,
            fontWeight: 600,
          }}
        >
          AI KONSALTING · FRANKFURT / SARAJEVO
        </div>

        {/* Brand name */}
        <div
          style={{
            display: 'flex',
            alignItems: 'baseline',
            marginBottom: 24,
          }}
        >
          <span
            style={{
              color: '#c8f060',
              fontSize: 84,
              fontWeight: 900,
              letterSpacing: '-3px',
              lineHeight: 1,
            }}
          >
            AI
          </span>
          <span
            style={{
              color: '#f5f3ee',
              fontSize: 84,
              fontWeight: 900,
              letterSpacing: '-3px',
              lineHeight: 1,
            }}
          >
            nžinjering
          </span>
        </div>

        {/* Tagline */}
        <div
          style={{
            color: 'rgba(245,243,238,0.6)',
            fontSize: 28,
            fontWeight: 300,
            maxWidth: 680,
            lineHeight: 1.4,
            marginBottom: 48,
          }}
        >
          Automatizujemo ono što vas usporava
        </div>

        {/* Bottom bar */}
        <div
          style={{
            display: 'flex',
            gap: 32,
            color: 'rgba(245,243,238,0.35)',
            fontSize: 16,
            fontWeight: 400,
          }}
        >
          <span>✓ Automatizacija procesa</span>
          <span>✓ AI integracije</span>
          <span>✓ Poslovna analitika</span>
        </div>
      </div>
    ),
    { ...size }
  )
}
