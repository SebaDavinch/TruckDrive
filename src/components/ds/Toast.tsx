import React from 'react';

interface ToastProps extends Omit<React.HTMLAttributes<HTMLDivElement>, 'title'> {
  tone?: 'info' | 'success' | 'warning' | 'danger' | 'accent';
  title?: React.ReactNode;
  icon?: React.ReactNode;
  onClose?: () => void;
}

export function Toast({
  tone = 'info',
  title,
  children,
  icon = null,
  onClose,
  style = {},
  ...rest
}: ToastProps) {
  const rail = {
    info: 'var(--blue-500)',
    success: 'var(--green-500)',
    warning: 'var(--amber-500)',
    danger: 'var(--red-500)',
    accent: 'var(--accent)',
  }[tone] || 'var(--blue-500)';

  const tint = {
    info: 'var(--blue-100)',
    success: 'var(--green-100)',
    warning: 'var(--amber-100)',
    danger: 'var(--red-100)',
    accent: 'var(--orange-100)',
  }[tone] || 'var(--blue-100)';

  return (
    <div
      role="status"
      style={{
        position: 'relative', display: 'flex', alignItems: 'flex-start', gap: 12,
        width: 340, padding: '13px 14px 13px 16px',
        background: 'var(--surface-card)', borderRadius: 'var(--radius-md)',
        border: '1px solid var(--border-subtle)', boxShadow: 'var(--shadow-lg)',
        overflow: 'hidden', ...style,
      }}
      {...rest}
    >
      <span style={{ position: 'absolute', left: 0, top: 0, bottom: 0, width: 4, background: rail }} />
      {icon && (
        <span style={{
          flex: 'none', display: 'inline-flex', alignItems: 'center', justifyContent: 'center',
          width: 30, height: 30, borderRadius: 'var(--radius-sm)', background: tint, color: rail,
        }}>{icon}</span>
      )}
      <div style={{ flex: 1, minWidth: 0, paddingTop: 1 }}>
        {title && (
          <div style={{ fontFamily: 'var(--font-sans)', fontWeight: 700, fontSize: 14, color: 'var(--text-strong)', letterSpacing: '-0.005em' }}>{title}</div>
        )}
        {children && (
          <div style={{ marginTop: title ? 3 : 0, fontSize: 13, lineHeight: 1.45, color: 'var(--text-muted)' }}>{children}</div>
        )}
      </div>
      <button
        type="button" onClick={() => onClose && onClose()} aria-label="Закрыть"
        style={{
          flex: 'none', width: 22, height: 22, marginTop: -2, marginRight: -2,
          display: 'inline-flex', alignItems: 'center', justifyContent: 'center',
          border: 'none', background: 'transparent', cursor: 'pointer',
          color: 'var(--text-faint)', fontSize: 17, lineHeight: 1, borderRadius: 'var(--radius-xs)',
        }}
      >×</button>
    </div>
  );
}
