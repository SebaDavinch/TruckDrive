import React from 'react';

interface StatProps extends React.HTMLAttributes<HTMLDivElement> {
  label: string;
  value: React.ReactNode;
  unit?: React.ReactNode;
  delta?: string | null;
  /** @deprecated use delta */
  trend?: string | null;
  deltaTone?: 'auto' | 'up' | 'down' | 'neutral';
  icon?: React.ReactNode;
  size?: 'sm' | 'md' | 'lg';
  tone?: 'default' | 'dark';
}

export function Stat({
  label,
  value,
  unit = null,
  delta: deltaProp = null,
  trend = null,
  deltaTone = 'auto',
  icon = null,
  size = 'md',
  tone = 'default',
  style = {},
  ...rest
}: StatProps) {
  const delta = deltaProp ?? trend;
  const sizes = { sm: { v: 24, l: 11 }, md: { v: 34, l: 12 }, lg: { v: 46, l: 13 } };
  const s = sizes[size] || sizes.md;
  const onDark = tone === 'dark';

  let dTone = deltaTone;
  if (dTone === 'auto' && typeof delta === 'string') {
    dTone = delta.trim().startsWith('-') ? 'down' : (delta.trim().startsWith('+') ? 'up' : 'neutral');
  }
  const resolvedTone = (dTone === 'auto' ? 'neutral' : dTone) as 'up' | 'down' | 'neutral';
  const deltaColor = { up: 'var(--green-500)', down: 'var(--red-500)', neutral: 'var(--text-muted)' }[resolvedTone];

  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: 4, ...style }} {...rest}>
      <div style={{ display: 'flex', alignItems: 'center', gap: 7 }}>
        {icon && <span style={{ display: 'inline-flex', width: 15, height: 15, color: onDark ? 'var(--orange-400)' : 'var(--accent)' }}>{icon}</span>}
        <span style={{
          fontSize: s.l, fontWeight: 700, letterSpacing: '0.06em', textTransform: 'uppercase',
          color: onDark ? 'var(--text-on-dark-muted)' : 'var(--text-muted)',
        }}>{label}</span>
      </div>
      <div style={{ display: 'flex', alignItems: 'baseline', gap: 6 }}>
        <span style={{
          fontFamily: 'var(--font-mono)', fontWeight: 700, fontSize: s.v, lineHeight: 1,
          letterSpacing: '-0.01em', fontVariantNumeric: 'tabular-nums',
          color: onDark ? '#fff' : 'var(--text-strong)',
        }}>{value}</span>
        {unit && <span style={{ fontFamily: 'var(--font-mono)', fontSize: s.v * 0.42, fontWeight: 500, color: onDark ? 'var(--text-on-dark-muted)' : 'var(--text-muted)' }}>{unit}</span>}
        {delta != null && (
          <span style={{ fontFamily: 'var(--font-mono)', fontSize: 12.5, fontWeight: 700, color: deltaColor, marginLeft: 2 }}>{delta}</span>
        )}
      </div>
    </div>
  );
}
