import React from 'react';

interface PlateProps extends React.HTMLAttributes<HTMLSpanElement> {
  region?: 'EU' | 'US' | 'none';
  tone?: 'light' | 'dark' | 'accent';
  size?: 'sm' | 'md' | 'lg';
}

export function Plate({
  children,
  region = 'EU',
  tone = 'light',
  size = 'md',
  style = {},
  ...rest
}: PlateProps) {
  const sizes = {
    sm: { h: 24, fs: 13, px: 8, band: 16, bandFs: 8 },
    md: { h: 32, fs: 17, px: 11, band: 20, bandFs: 9 },
    lg: { h: 44, fs: 24, px: 15, band: 28, bandFs: 11 },
  };
  const s = sizes[size] || sizes.md;

  const tones = {
    light:  { bg: '#FFFFFF', fg: 'var(--ink-900)', bd: 'var(--ink-700)' },
    dark:   { bg: 'var(--ink-900)', fg: '#FFFFFF', bd: 'var(--ink-700)' },
    accent: { bg: 'var(--accent)', fg: '#FFFFFF', bd: 'var(--orange-700)' },
  };
  const t = tones[tone] || tones.light;

  const bands: Record<string, { bg: string; fg: string; label: string }> = {
    EU:  { bg: '#1B3A8C', fg: '#FFD400', label: 'EU' },
    US:  { bg: '#0E1116', fg: '#FF6B1A', label: 'USA' },
  };
  const band = bands[region];

  return (
    <span
      style={{
        display: 'inline-flex', alignItems: 'stretch', height: s.h,
        borderRadius: 'var(--radius-plate)', overflow: 'hidden',
        border: `2px solid ${t.bd}`, background: t.bg,
        boxShadow: 'var(--shadow-xs)', verticalAlign: 'middle', ...style,
      }}
      {...rest}
    >
      {band && (
        <span style={{
          display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center',
          width: s.band, background: band.bg, color: band.fg,
          fontFamily: 'var(--font-mono)', fontWeight: 700, fontSize: s.bandFs,
          letterSpacing: '0.02em',
        }}>
          {band.label}
        </span>
      )}
      <span style={{
        display: 'inline-flex', alignItems: 'center', padding: `0 ${s.px}px`,
        fontFamily: 'var(--font-mono)', fontWeight: 700, fontSize: s.fs,
        letterSpacing: 'var(--ls-plate)', color: t.fg, lineHeight: 1,
      }}>
        {children}
      </span>
    </span>
  );
}
