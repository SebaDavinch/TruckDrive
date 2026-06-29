import React from 'react';

export interface TabItem {
  value: string;
  label: React.ReactNode;
  icon?: React.ReactNode;
  badge?: React.ReactNode;
}

interface TabsProps extends Omit<React.HTMLAttributes<HTMLDivElement>, 'onChange'> {
  tabs?: (TabItem | string)[];
  value?: string;
  defaultValue?: string;
  /** @deprecated use value (string) */
  active?: number;
  onChange?: ((value: string) => void) | ((index: number) => void);
  variant?: 'underline' | 'segmented' | 'pills';
}

export function Tabs({
  tabs: tabsProp = [],
  value,
  defaultValue,
  active: activeProp,
  onChange,
  variant = 'underline',
  style = {},
  ...rest
}: TabsProps) {
  // normalize tabs: string[] → TabItem[]
  const tabs: TabItem[] = tabsProp.map(t =>
    typeof t === 'string' ? { value: t, label: t } : t
  );

  const isControlledStr = value !== undefined;
  const isControlledNum = activeProp !== undefined;
  const [internal, setInternal] = React.useState(
    defaultValue ?? (isControlledNum ? (tabs[activeProp!]?.value) : (tabs[0]?.value))
  );

  const active = isControlledStr
    ? value
    : isControlledNum
      ? (tabs[activeProp!]?.value)
      : internal;

  const select = (v: string) => {
    if (!isControlledStr && !isControlledNum) setInternal(v);
    if (onChange) {
      if (isControlledNum) {
        const idx = tabs.findIndex(t => t.value === v);
        (onChange as (i: number) => void)(idx);
      } else {
        (onChange as (s: string) => void)(v);
      }
    }
  };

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
