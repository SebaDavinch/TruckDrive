import React from 'react';

const STATUS_COLORS: Record<string, string> = {
  online: 'var(--green-500)',
  idle: 'var(--amber-500)',
  offline: 'var(--ink-400)',
  driving: 'var(--accent)',
};

interface AvatarProps extends React.HTMLAttributes<HTMLSpanElement> {
  src?: string;
  name?: string;
  size?: 'xs' | 'sm' | 'md' | 'lg' | 'xl';
  shape?: 'circle' | 'rounded';
  status?: 'online' | 'idle' | 'offline' | 'driving' | null;
  ring?: boolean;
}

export function Avatar({
  src,
  name = '',
  size = 'md',
  shape = 'circle',
  status = null,
  ring = false,
  style = {},
  ...rest
}: AvatarProps) {
  const sizes = { xs: 24, sm: 32, md: 40, lg: 56, xl: 80 };
  const dim = sizes[size] || sizes.md;
  const radius = shape === 'rounded' ? Math.max(6, dim * 0.22) : '50%';
  const initials = name.split(' ').filter(Boolean).slice(0, 2).map(w => w[0]).join('').toUpperCase();
  const statusColor = status ? STATUS_COLORS[status] : null;

  return (
    <span style={{ position: 'relative', display: 'inline-flex', width: dim, height: dim, ...style }} {...rest}>
      <span
        style={{
          width: '100%', height: '100%', borderRadius: radius, overflow: 'hidden',
          display: 'flex', alignItems: 'center', justifyContent: 'center',
          background: src ? 'var(--ink-200)' : 'var(--ink-900)',
          color: '#fff', fontFamily: 'var(--font-display)', fontWeight: 700,
          fontSize: dim * 0.38, letterSpacing: '-0.02em',
          boxShadow: ring ? '0 0 0 2px var(--surface-card), 0 0 0 4px var(--accent)' : 'none',
        }}
      >
        {src
          ? <img src={src} alt={name} style={{ width: '100%', height: '100%', objectFit: 'cover' }} />
          : (initials || '?')}
      </span>
      {statusColor && (
        <span
          aria-label={status ?? undefined}
          style={{
            position: 'absolute', right: -1, bottom: -1,
            width: Math.max(8, dim * 0.28), height: Math.max(8, dim * 0.28),
            borderRadius: '50%', background: statusColor,
            border: '2px solid var(--surface-card)',
          }}
        />
      )}
    </span>
  );
}
