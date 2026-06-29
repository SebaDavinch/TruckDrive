import React from 'react';

interface CardProps extends Omit<React.HTMLAttributes<HTMLDivElement>, 'title'> {
  title?: React.ReactNode;
  subtitle?: React.ReactNode;
  action?: React.ReactNode;
  icon?: React.ReactNode;
  footer?: React.ReactNode;
  padding?: 'none' | 'sm' | 'md' | 'lg';
  tone?: 'default' | 'dark' | 'accent' | 'sunken';
  interactive?: boolean;
}

export function Card({
  children,
  title,
  subtitle,
  action = null,
  icon = null,
  footer = null,
  padding = 'md',
  tone = 'default',
  interactive = false,
  style = {},
  ...rest
}: CardProps) {
  const pads = { none: 0, sm: 14, md: 18, lg: 24 };
  const p = pads[padding] ?? 18;
  const [hover, setHover] = React.useState(false);

  const tones: Record<string, React.CSSProperties> = {
    default: { background: 'var(--surface-card)', color: 'var(--text-body)', border: '1px solid var(--border-subtle)' },
    dark:    { background: 'var(--ink-900)', color: 'var(--text-on-dark)', border: '1px solid var(--ink-800)' },
    accent:  { background: 'var(--orange-50)', color: 'var(--text-body)', border: '1px solid var(--orange-200)' },
    sunken:  { background: 'var(--surface-sunken)', color: 'var(--text-body)', border: '1px solid var(--border-subtle)' },
  };
  const t = tones[tone] || tones.default;
  const onDark = tone === 'dark';

  return (
    <div
      onMouseEnter={() => setHover(true)} onMouseLeave={() => setHover(false)}
      style={{
        borderRadius: 'var(--radius-lg)', overflow: 'hidden', ...t,
        boxShadow: interactive && hover ? 'var(--shadow-lg)' : 'var(--shadow-sm)',
        transform: interactive && hover ? 'translateY(-2px)' : 'none',
        transition: 'box-shadow var(--dur-base) var(--ease-out), transform var(--dur-base) var(--ease-out)',
        cursor: interactive ? 'pointer' : 'default', ...style,
      }}
      {...rest}
    >
      {(title || action) && (
        <div style={{
          display: 'flex', alignItems: 'center', gap: 12, padding: `${Math.max(14, p)}px ${Math.max(16, p)}px`,
          paddingBottom: 12, borderBottom: children ? `1px solid ${onDark ? 'var(--border-on-dark)' : 'var(--border-subtle)'}` : 'none',
        }}>
          {icon && <span style={{ display: 'inline-flex', width: 20, height: 20, color: 'var(--accent)' }}>{icon}</span>}
          <div style={{ flex: 1, minWidth: 0 }}>
            {title && <div style={{ fontFamily: 'var(--font-sans)', fontWeight: 700, fontSize: 15, color: onDark ? '#fff' : 'var(--text-strong)' }}>{title}</div>}
            {subtitle && <div style={{ fontSize: 12.5, color: onDark ? 'var(--text-on-dark-muted)' : 'var(--text-muted)', marginTop: 2 }}>{subtitle}</div>}
          </div>
          {action}
        </div>
      )}
      {children != null && <div style={{ padding: p }}>{children}</div>}
      {footer && (
        <div style={{
          padding: `12px ${p}px`, borderTop: `1px solid ${onDark ? 'var(--border-on-dark)' : 'var(--border-subtle)'}`,
          background: onDark ? 'transparent' : 'var(--ink-25)',
        }}>{footer}</div>
      )}
    </div>
  );
}
