import React from 'react';

interface DialogProps extends Omit<React.HTMLAttributes<HTMLDivElement>, 'title'> {
  open?: boolean;
  onClose?: () => void;
  title?: React.ReactNode;
  description?: React.ReactNode;
  icon?: React.ReactNode;
  tone?: 'default' | 'accent' | 'danger';
  size?: 'sm' | 'md' | 'lg';
  footer?: React.ReactNode;
  closeOnScrim?: boolean;
}

export function Dialog({
  open = true,
  onClose,
  title,
  description,
  icon = null,
  tone = 'default',
  size = 'md',
  children,
  footer = null,
  closeOnScrim = true,
  style = {},
  ...rest
}: DialogProps) {
  if (!open) return null;

  const widths = { sm: 380, md: 480, lg: 640 };
  const accent = {
    default: 'var(--ink-300)',
    accent: 'var(--accent)',
    danger: 'var(--red-500)',
  }[tone] || 'var(--ink-300)';

  return (
    <div
      onMouseDown={(e) => { if (closeOnScrim && e.target === e.currentTarget) onClose && onClose(); }}
      style={{
        position: 'fixed', inset: 0, zIndex: 1000,
        display: 'flex', alignItems: 'center', justifyContent: 'center', padding: 24,
        background: 'rgba(14,17,22,0.55)', backdropFilter: 'blur(3px)',
      }}
    >
      <div
        role="dialog" aria-modal="true"
        style={{
          width: '100%', maxWidth: widths[size] || widths.md,
          background: 'var(--surface-card)', borderRadius: 'var(--radius-lg)',
          boxShadow: 'var(--shadow-xl)', border: '1px solid var(--border-subtle)',
          overflow: 'hidden', ...style,
        }}
        {...rest}
      >
        <div style={{ height: 4, background: accent }} />
        <div style={{ padding: '22px 24px 0' }}>
          <div style={{ display: 'flex', alignItems: 'flex-start', gap: 14 }}>
            {icon && (
              <span style={{
                flex: 'none', display: 'inline-flex', alignItems: 'center', justifyContent: 'center',
                width: 40, height: 40, borderRadius: 'var(--radius-md)',
                background: tone === 'danger' ? 'var(--red-100)' : tone === 'accent' ? 'var(--orange-100)' : 'var(--ink-100)',
                color: tone === 'danger' ? 'var(--red-600)' : tone === 'accent' ? 'var(--orange-700)' : 'var(--ink-600)',
              }}>{icon}</span>
            )}
            <div style={{ flex: 1, minWidth: 0 }}>
              {title && (
                <h2 style={{
                  margin: 0, fontFamily: 'var(--font-display)', fontWeight: 700, fontSize: 20,
                  letterSpacing: '-0.01em', color: 'var(--text-strong)',
                }}>{title}</h2>
              )}
              {description && (
                <p style={{ margin: '6px 0 0', fontSize: 14, lineHeight: 1.5, color: 'var(--text-muted)' }}>{description}</p>
              )}
            </div>
            <button
              type="button" onClick={() => onClose && onClose()} aria-label="Закрыть"
              style={{
                flex: 'none', width: 30, height: 30, marginTop: -4, marginRight: -6,
                display: 'inline-flex', alignItems: 'center', justifyContent: 'center',
                border: 'none', background: 'transparent', borderRadius: 'var(--radius-sm)',
                cursor: 'pointer', color: 'var(--text-faint)', fontSize: 20, lineHeight: 1,
              }}
            >×</button>
          </div>
        </div>

        {children != null && (
          <div style={{ padding: '16px 24px 4px', fontSize: 14, lineHeight: 1.55, color: 'var(--text-body)' }}>
            {children}
          </div>
        )}

        <div style={{
          display: 'flex', justifyContent: 'flex-end', gap: 10,
          padding: '18px 24px 22px',
        }}>
          {footer}
        </div>
      </div>
    </div>
  );
}
