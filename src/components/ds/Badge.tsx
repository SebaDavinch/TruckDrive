import React from 'react';

interface BadgeProps extends React.HTMLAttributes<HTMLSpanElement> {
  tone?: 'neutral' | 'default' | 'accent' | 'success' | 'info' | 'warning' | 'danger' | 'dark';
  variant?: 'soft' | 'solid' | 'outline';
  dot?: boolean;
  size?: 'sm' | 'md';
}

export function Badge({
  children,
  tone = 'neutral',
  variant = 'soft',
  dot = false,
  size = 'md',
  style = {},
  ...rest
}: BadgeProps) {
  const palettes: Record<string, { fg: string; bg: string; bd: string; solid: string }> = {
    neutral: { fg: 'var(--ink-600)', bg: 'var(--ink-100)', bd: 'var(--ink-200)', solid: 'var(--ink-700)' },
    default: { fg: 'var(--ink-600)', bg: 'var(--ink-100)', bd: 'var(--ink-200)', solid: 'var(--ink-700)' },
    accent:  { fg: 'var(--orange-700)', bg: 'var(--orange-100)', bd: 'var(--orange-200)', solid: 'var(--accent)' },
    success: { fg: 'var(--green-600)', bg: 'var(--green-100)', bd: '#BBE7CC', solid: 'var(--green-500)' },
    info:    { fg: 'var(--blue-600)', bg: 'var(--blue-100)', bd: '#BEDDFF', solid: 'var(--blue-500)' },
    warning: { fg: 'var(--amber-600)', bg: 'var(--amber-100)', bd: '#F4E1A1', solid: 'var(--amber-500)' },
    danger:  { fg: 'var(--red-600)', bg: 'var(--red-100)', bd: '#F4C4BF', solid: 'var(--red-500)' },
    dark:    { fg: '#fff', bg: 'var(--ink-900)', bd: 'var(--ink-900)', solid: 'var(--ink-900)' },
  };
  const p = palettes[tone] || palettes.neutral;
  const dims = size === 'sm' ? { h: 18, px: 7, fs: 11 } : { h: 22, px: 9, fs: 12 };

  let css: React.CSSProperties;
  if (variant === 'solid') css = { background: p.solid, color: tone === 'warning' ? '#3d2a00' : '#fff', border: '1px solid transparent' };
  else if (variant === 'outline') css = { background: 'transparent', color: p.fg, border: `1px solid ${p.bd}` };
  else css = { background: p.bg, color: p.fg, border: '1px solid transparent' };

  return (
    <span
      style={{
        display: 'inline-flex', alignItems: 'center', gap: 5,
        height: dims.h, padding: `0 ${dims.px}px`,
        fontFamily: 'var(--font-sans)', fontWeight: 600, fontSize: dims.fs,
        letterSpacing: '0.01em', lineHeight: 1, borderRadius: 'var(--radius-pill)',
        whiteSpace: 'nowrap', ...css, ...style,
      }}
      {...rest}
    >
      {dot && <span style={{ width: 6, height: 6, borderRadius: '50%', background: variant === 'solid' ? '#fff' : p.solid }} />}
      {children}
    </span>
  );
}
