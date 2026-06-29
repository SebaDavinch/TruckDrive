import React from 'react';

/**
 * Tabs — segmented or underline tab bar. Controlled or uncontrolled.
 * tabs: [{ value, label, icon?, badge? }]
 */
export function Tabs({
  tabs = [],
  value,
  defaultValue,
  onChange,
  variant = 'underline',  // underline | segmented
  style = {},
  ...rest
}) {
  const isControlled = value !== undefined;
  const [internal, setInternal] = React.useState(defaultValue ?? (tabs[0] && tabs[0].value));
  const active = isControlled ? value : internal;
  const select = (v) => { if (!isControlled) setInternal(v); onChange && onChange(v); };

  if (variant === 'segmented') {
    return (
      <div style={{
        display: 'inline-flex', gap: 3, padding: 3, background: 'var(--surface-sunken)',
        borderRadius: 'var(--radius-md)', border: '1px solid var(--border-subtle)', ...style,
      }} {...rest}>
        {tabs.map(t => {
          const on = t.value === active;
          return (
            <button key={t.value} type="button" onClick={() => select(t.value)}
              style={{
                display: 'inline-flex', alignItems: 'center', gap: 7, height: 32, padding: '0 14px',
                border: 'none', borderRadius: 'var(--radius-sm)', cursor: 'pointer',
                fontFamily: 'var(--font-sans)', fontWeight: 600, fontSize: 13.5,
                background: on ? 'var(--surface-card)' : 'transparent',
                color: on ? 'var(--text-strong)' : 'var(--text-muted)',
                boxShadow: on ? 'var(--shadow-xs)' : 'none',
                transition: 'background var(--dur-fast), color var(--dur-fast)',
              }}>
              {t.icon && <span style={{ display: 'inline-flex', width: 15, height: 15 }}>{t.icon}</span>}
              {t.label}
            </button>
          );
        })}
      </div>
    );
  }

  return (
    <div style={{ display: 'flex', gap: 4, borderBottom: '1px solid var(--border-subtle)', ...style }} {...rest}>
      {tabs.map(t => {
        const on = t.value === active;
        return (
          <button key={t.value} type="button" onClick={() => select(t.value)}
            style={{
              position: 'relative', display: 'inline-flex', alignItems: 'center', gap: 7,
              height: 42, padding: '0 4px', margin: '0 8px', border: 'none', background: 'transparent',
              cursor: 'pointer', fontFamily: 'var(--font-sans)', fontWeight: 600, fontSize: 14,
              color: on ? 'var(--text-strong)' : 'var(--text-muted)',
              transition: 'color var(--dur-fast)',
            }}>
            {t.icon && <span style={{ display: 'inline-flex', width: 16, height: 16 }}>{t.icon}</span>}
            {t.label}
            {t.badge != null && (
              <span style={{
                fontFamily: 'var(--font-mono)', fontSize: 11, fontWeight: 700, padding: '1px 6px',
                borderRadius: 'var(--radius-pill)', background: on ? 'var(--orange-100)' : 'var(--ink-100)',
                color: on ? 'var(--orange-700)' : 'var(--text-muted)',
              }}>{t.badge}</span>
            )}
            <span style={{
              position: 'absolute', left: 0, right: 0, bottom: -1, height: 2.5, borderRadius: '2px 2px 0 0',
              background: on ? 'var(--accent)' : 'transparent', transition: 'background var(--dur-fast)',
            }} />
          </button>
        );
      })}
    </div>
  );
}
