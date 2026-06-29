import React from 'react';

export interface SelectOption {
  value: string;
  label: string;
}

interface SelectProps extends Omit<React.SelectHTMLAttributes<HTMLSelectElement>, 'size'> {
  label?: React.ReactNode;
  hint?: React.ReactNode;
  error?: React.ReactNode;
  options?: (SelectOption | string)[];
  size?: 'sm' | 'md' | 'lg';
  placeholder?: string;
  containerStyle?: React.CSSProperties;
}

export function Select({
  label,
  hint,
  error,
  options = [],
  size = 'md',
  disabled = false,
  placeholder,
  style,
  id,
  containerStyle = {},
  ...rest
}: SelectProps) {
  const sizes = { sm: { h: 34, fs: 13, px: 10 }, md: { h: 42, fs: 14, px: 12 }, lg: { h: 50, fs: 16, px: 14 } };
  const s = sizes[size] || sizes.md;
  const [focus, setFocus] = React.useState(false);
  const reactId = React.useId();
  const fieldId = id || reactId;
  const borderColor = error ? 'var(--red-500)' : (focus ? 'var(--accent)' : 'var(--border-strong)');
  const norm = options.map(o => (typeof o === 'string' ? { value: o, label: o } : o));

  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: 6, ...containerStyle }}>
      {label && <label htmlFor={fieldId} style={{ fontSize: 13, fontWeight: 600, color: 'var(--text-strong)' }}>{label}</label>}
      <div style={{ position: 'relative' }}>
        <select
          id={fieldId} disabled={disabled}
          onFocus={() => setFocus(true)} onBlur={() => setFocus(false)}
          style={{
            width: '100%', height: s.h, appearance: 'none', WebkitAppearance: 'none',
            padding: `0 ${s.px + 24}px 0 ${s.px}px`,
            background: disabled ? 'var(--ink-50)' : 'var(--surface-card)',
            border: `1px solid ${borderColor}`, borderRadius: 'var(--radius-md)',
            boxShadow: focus ? 'var(--focus-ring)' : 'var(--shadow-xs)',
            fontFamily: 'var(--font-sans)', fontSize: s.fs, color: 'var(--text-strong)',
            cursor: disabled ? 'not-allowed' : 'pointer', outline: 'none',
            transition: 'border-color var(--dur-fast), box-shadow var(--dur-fast)', opacity: disabled ? 0.6 : 1,
            ...style,
          }}
          {...rest}
        >
          {placeholder && <option value="" disabled>{placeholder}</option>}
          {norm.map(o => <option key={o.value} value={o.value}>{o.label}</option>)}
        </select>
        <span style={{
          position: 'absolute', right: s.px, top: '50%', transform: 'translateY(-50%)',
          pointerEvents: 'none', color: 'var(--text-faint)', display: 'inline-flex', width: 16, height: 16,
        }}>
          <svg viewBox="0 0 16 16" width="16" height="16" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round"><path d="M4 6l4 4 4-4"/></svg>
        </span>
      </div>
      {error
        ? <span style={{ fontSize: 12, color: 'var(--red-600)' }}>{error}</span>
        : hint ? <span style={{ fontSize: 12, color: 'var(--text-muted)' }}>{hint}</span> : null}
    </div>
  );
}
