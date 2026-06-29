import React from 'react';

interface CheckboxProps extends Omit<React.InputHTMLAttributes<HTMLInputElement>, 'size'> {
  label?: React.ReactNode;
  size?: 'sm' | 'md';
  containerStyle?: React.CSSProperties;
}

export function Checkbox({
  checked,
  defaultChecked,
  onChange,
  label,
  disabled = false,
  size = 'md',
  style,
  id,
  containerStyle = {},
  ...rest
}: CheckboxProps) {
  const dim = size === 'sm' ? 16 : 20;
  const isControlled = checked !== undefined;
  const [internal, setInternal] = React.useState(!!defaultChecked);
  const on = isControlled ? checked : internal;
  const reactId = React.useId();
  const fieldId = id || reactId;

  const toggle = (e: React.ChangeEvent<HTMLInputElement>) => {
    if (disabled) return;
    if (!isControlled) setInternal(e.target.checked);
    onChange && onChange(e);
  };

  return (
    <label htmlFor={fieldId} style={{
      display: 'inline-flex', alignItems: 'center', gap: 9,
      cursor: disabled ? 'not-allowed' : 'pointer', opacity: disabled ? 0.55 : 1, ...containerStyle,
    }}>
      <span style={{ position: 'relative', display: 'inline-flex', width: dim, height: dim }}>
        <input
          id={fieldId} type="checkbox" checked={on} onChange={toggle} disabled={disabled}
          style={{ position: 'absolute', opacity: 0, width: dim, height: dim, margin: 0, cursor: 'inherit', ...style }}
          {...rest}
        />
        <span style={{
          width: dim, height: dim, borderRadius: 'var(--radius-xs)',
          background: on ? 'var(--accent)' : 'var(--surface-card)',
          border: `1.5px solid ${on ? 'var(--accent)' : 'var(--border-strong)'}`,
          display: 'inline-flex', alignItems: 'center', justifyContent: 'center',
          transition: 'background var(--dur-fast), border-color var(--dur-fast)',
        }}>
          {on && (
            <svg viewBox="0 0 16 16" width={dim * 0.7} height={dim * 0.7} fill="none" stroke="#fff" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round"><path d="M3.5 8.5l3 3 6-7"/></svg>
          )}
        </span>
      </span>
      {label && <span style={{ fontSize: size === 'sm' ? 13 : 14, color: 'var(--text-body)' }}>{label}</span>}
    </label>
  );
}
