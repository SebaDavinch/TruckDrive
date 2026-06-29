import React from 'react';

interface ButtonProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: 'primary' | 'secondary' | 'ghost' | 'danger' | 'dark';
  size?: 'sm' | 'md' | 'lg';
  iconLeft?: React.ReactNode;
  iconRight?: React.ReactNode;
  fullWidth?: boolean;
}

export function Button({
  children,
  variant = 'primary',
  size = 'md',
  iconLeft = null,
  iconRight = null,
  fullWidth = false,
  disabled = false,
  type = 'button',
  onClick,
  style = {},
  ...rest
}: ButtonProps) {
  const sizes = {
    sm: { h: 34, px: 14, fs: 13, gap: 6, icon: 15 },
    md: { h: 42, px: 18, fs: 14, gap: 8, icon: 17 },
    lg: { h: 52, px: 26, fs: 16, gap: 10, icon: 20 },
  };
  const s = sizes[size] || sizes.md;

  const variants = {
    primary: {
      background: 'var(--accent)', color: 'var(--on-accent)',
      border: '1px solid transparent', boxShadow: 'var(--shadow-accent)',
    },
    secondary: {
      background: 'var(--surface-card)', color: 'var(--text-strong)',
      border: '1px solid var(--border-strong)', boxShadow: 'var(--shadow-xs)',
    },
    ghost: {
      background: 'transparent', color: 'var(--text-body)',
      border: '1px solid transparent', boxShadow: 'none',
    },
    danger: {
      background: 'var(--red-500)', color: '#fff',
      border: '1px solid transparent', boxShadow: '0 6px 18px rgba(226,59,46,0.28)',
    },
    dark: {
      background: 'var(--ink-900)', color: '#fff',
      border: '1px solid transparent', boxShadow: 'var(--shadow-sm)',
    },
  };
  const v = variants[variant] || variants.primary;

  const [hover, setHover] = React.useState(false);
  const [active, setActive] = React.useState(false);

  const hoverBg = {
    primary: 'var(--accent-hover)',
    secondary: 'var(--ink-50)',
    ghost: 'var(--ink-100)',
    danger: 'var(--red-600)',
    dark: 'var(--ink-800)',
  }[variant];

  return (
    <button
      type={type}
      disabled={disabled}
      onClick={onClick}
      onMouseEnter={() => setHover(true)}
      onMouseLeave={() => { setHover(false); setActive(false); }}
      onMouseDown={() => setActive(true)}
      onMouseUp={() => setActive(false)}
      style={{
        display: 'inline-flex', alignItems: 'center', justifyContent: 'center',
        gap: s.gap, height: s.h, padding: `0 ${s.px}px`,
        width: fullWidth ? '100%' : 'auto',
        fontFamily: 'var(--font-sans)', fontWeight: 600, fontSize: s.fs,
        letterSpacing: '0.01em', lineHeight: 1, whiteSpace: 'nowrap',
        borderRadius: 'var(--radius-md)', cursor: disabled ? 'not-allowed' : 'pointer',
        transition: 'background var(--dur-fast) var(--ease-out), transform var(--dur-fast) var(--ease-snap), box-shadow var(--dur-fast)',
        transform: active && !disabled ? 'translateY(1px) scale(0.985)' : 'none',
        opacity: disabled ? 0.45 : 1,
        ...v,
        background: hover && !disabled ? hoverBg : v.background,
        ...style,
      }}
      {...rest}
    >
      {iconLeft && <span style={{ display: 'inline-flex', width: s.icon, height: s.icon }} aria-hidden>{iconLeft}</span>}
      {children}
      {iconRight && <span style={{ display: 'inline-flex', width: s.icon, height: s.icon }} aria-hidden>{iconRight}</span>}
    </button>
  );
}
