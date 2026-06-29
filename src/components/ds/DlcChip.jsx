import React from 'react';

/**
 * DlcChip — a map-expansion (DLC) requirement chip. A TruckDrive domain
 * primitive: companies and convoys list which ETS2/ATS map DLCs are required.
 * Shows a region dot, the map name, the game tag, and an owned/missing state.
 * NOTE: uses plain text names + a region color — never SCS's DLC cover art.
 */
export function DlcChip({
  name,
  game = 'ETS2',        // ETS2 | ATS
  region = null,        // hex dot color (country/state accent)
  owned = null,         // null = neutral · true = owned · false = missing
  size = 'md',          // sm | md
  style = {},
  ...rest
}) {
  const dims = size === 'sm' ? { h: 22, fs: 11.5, px: 8, dot: 7 } : { h: 28, fs: 13, px: 10, dot: 8 };
  const missing = owned === false;

  const gameColors = {
    ETS2: { bg: 'var(--blue-100)', fg: 'var(--blue-600)' },
    ATS:  { bg: 'var(--orange-100)', fg: 'var(--orange-700)' },
  }[game] || { bg: 'var(--ink-100)', fg: 'var(--ink-600)' };

  return (
    <span
      title={missing ? `${name} — нет DLC` : name}
      style={{
        display: 'inline-flex', alignItems: 'center', gap: 7, height: dims.h, padding: `0 ${dims.px}px`,
        borderRadius: 'var(--radius-sm)', fontFamily: 'var(--font-sans)', fontWeight: 600, fontSize: dims.fs,
        background: missing ? 'transparent' : 'var(--surface-card)',
        border: `1px solid ${missing ? 'var(--red-100)' : 'var(--border-subtle)'}`,
        color: missing ? 'var(--red-600)' : 'var(--text-strong)',
        opacity: missing ? 0.92 : 1, whiteSpace: 'nowrap', ...style,
      }}
      {...rest}
    >
      {owned === false
        ? <svg width={dims.dot + 4} height={dims.dot + 4} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round"><rect x="5" y="11" width="14" height="9" rx="2"/><path d="M8 11V8a4 4 0 0 1 8 0v3"/></svg>
        : <span style={{ width: dims.dot, height: dims.dot, borderRadius: '50%', background: region || 'var(--ink-300)', flex: 'none' }} />}
      <span>{name}</span>
      <span style={{
        fontFamily: 'var(--font-mono)', fontSize: dims.fs - 2.5, fontWeight: 700, letterSpacing: '0.02em',
        padding: '1px 5px', borderRadius: 'var(--radius-xs)', background: gameColors.bg, color: gameColors.fg,
      }}>{game}</span>
    </span>
  );
}
