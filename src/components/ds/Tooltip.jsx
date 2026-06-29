import React from 'react';

/**
 * Tooltip — hover/focus label on a graphite chip. Wraps a single trigger child.
 */
export function Tooltip({
  label,
  side = 'top',        // top | bottom | left | right
  children,
  style = {},
  ...rest
}) {
  const [show, setShow] = React.useState(false);

  const pos = {
    top:    { bottom: '100%', left: '50%', transform: 'transl(-50%, -8px)' },
    bottom: { top: '100%', left: '50%', transform: 'translate(-50%, 8px)' },
    left:   { right: '100%', top: '50%', transform: 'translate(-8px, -50%)' },
    right:  { left: '100%', top: '50%', transform: 'translate(8px, -50%)' },
  }[side] || {};
  // fix typo-safe transform for top
  if (side === 'top') pos.transform = 'translate(-50%, -8px)';

  return (
    <span
      style={{ position: 'relative', display: 'inline-flex', ...style }}
      onMouseEnter={() => setShow(true)}
      onMouseLeave={() => setShow(false)}
      onFocus={() => setShow(true)}
      onBlur={() => setShow(false)}
      {...rest}
    >
      {children}
      {show && label && (
        <span
          role="tooltip"
          style={{
            position: 'absolute', ...pos, zIndex: 1200, whiteSpace: 'nowrap',
            padding: '6px 9px', borderRadius: 'var(--radius-sm)',
            background: 'var(--ink-900)', color: '#fff',
            fontFamily: 'var(--font-sans)', fontSize: 12.5, fontWeight: 600,
            letterSpacing: '0.005em', boxShadow: 'var(--shadow-md)', pointerEvents: 'none',
          }}
        >{label}</span>
      )}
    </span>
  );
}
