import React from 'react';

interface IconButtonProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: 'ghost' | 'solid' | 'outline' | 'dark';
  size?: 'sm' | 'md' | 'lg';
  label?: string;
}

export function IconButton({
  children,
  variant = 'ghost',
  size = 'md',
  disabled = false,
  label,
  onClick,
  style = {},
  ...rest
}: IconButtonProps) {
  const sizes = { sm: 30, md: 38, lg: 46 };
  const dim = sizes[size] || sizes.md;
  const [hover, setHover] = React.useState(false);
  const [active, setActive] = React.useState(false);

  const variants = {
    ghost:   { background: 'transparent', color: 'var(--text-muted)', border: '1px solid transparent', hover: 'var(--ink-100)' },
    solid:   { background: 'var(--accent)', color: '#fff', border: '1px solid transparent', hover: 'var(--accent-hover)' },
    outline: { background: 'var(--surface-card)', color: 'var(--text-body)', border: '1px solid var(--border-strong)', hover: 'var(--ink-50)' },
    dark:    { background: 'var(--ink-900)', color: '#fff', border: '1px solid transparent', hover: 'var(--ink-800)' },
  };
  const v = variants[variant] || variants.ghost;

  return (
    <button
      type="button" aria-label={label} title={label} disabled={disabled} onClick={onClick}
      onMouseEnter={() => setHover(true)} onMouseLeave={() => { setHover(false); setActive(false); }}
      onMouseDown={() => setActive(true)} onMouseUp={() => setActive(false)}
      style={{
        display: 'inline-flex', alignItems: 'center', justifyContent: 'center',
        width: dim, height: dim, padding: 0,
        borderRadius: 'var(--radius-md)', cursor: disabled ? 'not-allowed' : 'pointer',
        background: hover && !disabled ? v.hover : v.background,
        color: v.color, border: v.border,
        transition: 'background var(--dur-fast) var(--ease-out), transform var(--dur-fast) var(--ease-snap)',
        transform: active && !disabled ? 'scale(0.92)' : 'none',
        opacity: disabled ? 0.45 : 1,
        ...style,
      }}
      {...rest}
    >
      <span style={{ display: 'inline-flex', width: Math.round(dim * 0.46), height: Math.round(dim * 0.46) }}>{children}</span>
    </button>
  );
}
