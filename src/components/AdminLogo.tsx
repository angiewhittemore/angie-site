import React from 'react'

const word: React.CSSProperties = {
  fontFamily: "'Helvena', 'Manrope', system-ui, sans-serif",
  fontWeight: 900,
  letterSpacing: '-0.05em',
  color: '#B84A72',
  lineHeight: 1,
}

export const AdminLogo = () => (
  <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 10 }}>
    <span style={{ ...word, fontSize: 64 }}>angie</span>
    <span style={{ fontFamily: 'Manrope, system-ui, sans-serif', fontSize: 11, letterSpacing: '0.32em', textTransform: 'uppercase', color: '#3A0D22', opacity: 0.7 }}>
      Just ask me.
    </span>
  </div>
)

export const AdminIcon = () => <span style={{ ...word, fontSize: 26 }}>a</span>
