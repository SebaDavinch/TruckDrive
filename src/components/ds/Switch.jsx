import React from 'react';

/**
 * Switch — toggle for settings (e.g. public company, convoy notifications).
 */
export function Switch({
  checked,
  defaultChecked,
  onChange,
  label,
  disabled = false,
  size = 'md',   // sm | md
  style = {},
  id,
  ...rest
}) {
  const dims = size === 'sm' ? { w: 34, h: 20, k: 14 } : { w: 44, h: 26, k: 20 };
  const isControlled = checked !== undefined;
  const [internal, setInternal] = React.useState(!!defaultChecked);
  const on = isControlled ? checked : internal;
  const reactId = React.useId();
  const fieldId = id || reactId;

  const toggle = (e) => {
    if (disabled) return;
    if (!isControlled) setInternal(e.target.checked);
    onChange && onChange(e);
  };

  return (
    <label htmlFor={fieldId} style={{
      display: 'inline-flex', alignItems: 'center', gap: 10,
      cursor: disabled ? 'not-allowed' : 'pointer', opacity: disabled ? 0.55 : 1, ...style,
    }}>
      <span style={{ position: 'relative', display: 'inline-flex', width: dims.w, height: dims.h }}>
        <input
          id={fieldId} type="checkbox" checked={on} onChange={toggle} disabled={disabled}
          style={{ position: 'absolute', opacity: 0, width: '100%', height: '100%', margin: 0, cursor: 'inherit' }}
          {...rest}
        />
        <span style={{
          width: dims.w, height: dims.h, borderRadius: 'var(--radius-pill)',
          background: on ? 'var(--accent)' : 'var(--ink-300)',
          transition: 'background var(--dur-base) var(--ease-out)',
        }} />
        <span style={{
          position: 'absolute', top: (dims.h - dims.k) / 2, left: on ? dims.w - dims.k - (dims.h - dims.k) / 2 : (dims.h - dims.k) / 2,
          width: dims.k, height: dims.k, borderRadius: '50%', background: '#fff',
          boxShadow: 'var(--shadow-sm)', transition: 'left var(--dur-base) var(--ease-snap)',
        }} />
      </span>
      {label && <span style={{ fontSize: size === 'sm' ? 13 : 14, color: 'var(--text-body)' }}>{label}</span>}
    </label>
  );
}
