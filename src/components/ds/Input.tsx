import React from 'react';

interface InputProps extends Omit<React.InputHTMLAttributes<HTMLInputElement>, 'size' | 'prefix'> {
  label?: React.ReactNode;
  hint?: React.ReactNode;
  error?: React.ReactNode;
  iconLeft?: React.ReactNode;
  prefix?: React.ReactNode;
  suffix?: React.ReactNode;
  size?: 'sm' | 'md' | 'lg';
  containerStyle?: React.CSSProperties;
}

export function Input({
  label,
  hint,
  error,
  iconLeft = null,
  prefix = null,
  suffix = null,
  size = 'md',
  type = 'text',
  disabled = false,
  style,
  id,
  containerStyle = {},
  ...rest
}: InputProps) {
  const sizes = { sm: { h: 34, fs: 13, px: 10 }, md: { h: 42, fs: 14, px: 12 }, lg: { h: 50, fs: 16, px: 14 } };
  const s = sizes[size] || sizes.md;
  const [focus, setFocus] = React.useState(false);
  const reactId = React.useId();
  const fieldId = id || reactId;
  const borderColor = error ? 'var(--red-500)' : (focus ? 'var(--accent)' : 'var(--border-strong)');

  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: 6, ...containerStyle }}>
      {label && (
        <label htmlFor={fieldId} style={{ fontSize: 13, fontWeight: 600, color: 'var(--text-strong)' }}>{label}</label>
      )}
      <div
        style={{
          display: 'flex', alignItems: 'center', height: s.h,
          background: disabled ? 'var(--ink-50)' : 'var(--surface-card)',
          border: `1px solid ${borderColor}`, borderRadius: 'var(--radius-md)',
          boxShadow: focus ? 'var(--focus-ring)' : 'var(--shadow-xs)',
          transition: 'border-color var(--dur-fast), box-shadow var(--dur-fast)',
          overflow: 'hidden', opacity: disabled ? 0.6 : 1,
        }}
      >
        {iconLeft && <span style={{ display: 'inline-flex', width: 17, height: 17, marginLeft: s.px, color: 'var(--text-faint)' }}>{iconLeft}</span>}
        {prefix && <span style={{ paddingLeft: s.px, fontFamily: 'var(--font-mono)', fontSize: s.fs, color: 'var(--text-muted)' }}>{prefix}</span>}
        <input
          id={fieldId} type={type} disabled={disabled}
          onFocus={() => setFocus(true)} onBlur={() => setFocus(false)}
          style={{
            flex: 1, minWidth: 0, height: '100%', border: 'none', outline: 'none', background: 'transparent',
            padding: `0 ${s.px}px`, fontFamily: 'var(--font-sans)', fontSize: s.fs, color: 'var(--text-strong)',
            ...style,
          }}
          {...rest}
        />
        {suffix && <span style={{ paddingRight: s.px, fontFamily: 'var(--font-mono)', fontSize: s.fs - 1, color: 'var(--text-muted)', whiteSpace: 'nowrap' }}>{suffix}</span>}
      </div>
      {error
        ? <span style={{ fontSize: 12, color: 'var(--red-600)' }}>{error}</span>
        : hint ? <span style={{ fontSize: 12, color: 'var(--text-muted)' }}>{hint}</span> : null}
    </div>
  );
}
