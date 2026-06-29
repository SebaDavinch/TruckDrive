import React from 'react';

interface TagProps extends React.HTMLAttributes<HTMLSpanElement> {
  icon?: React.ReactNode;
  removable?: boolean;
  onRemove?: (e: React.MouseEvent) => void;
  active?: boolean;
  /** @deprecated use children */
  label?: React.ReactNode;
}

export function Tag({
  children,
  label,
  icon = null,
  removable = false,
  onRemove,
  active = false,
  style = {},
  ...rest
}: TagProps) {
  const content = children ?? label;
  const [hover, setHover] = React.useState(false);
  const clickable = !!rest.onClick;
  return (
    <span
      onMouseEnter={() => setHover(true)} onMouseLeave={() => setHover(false)}
      style={{
        display: 'inline-flex', alignItems: 'center', gap: 6,
        height: 28, padding: '0 10px',
        fontFamily: 'var(--font-sans)', fontWeight: 500, fontSize: 13, lineHeight: 1,
        color: active ? 'var(--orange-700)' : 'var(--text-body)',
        background: active ? 'var(--orange-100)' : (hover && clickable ? 'var(--ink-100)' : 'var(--ink-50)'),
        border: `1px solid ${active ? 'var(--orange-200)' : 'var(--border-subtle)'}`,
        borderRadius: 'var(--radius-sm)', whiteSpace: 'nowrap',
        cursor: clickable ? 'pointer' : 'default',
        transition: 'background var(--dur-fast), border-color var(--dur-fast)',
        ...style,
      }}
      {...rest}
    >
      {icon && <span style={{ display: 'inline-flex', width: 14, height: 14, color: 'var(--text-muted)' }}>{icon}</span>}
      {content}
      {removable && (
        <button
          type="button" aria-label="Удалить"
          onClick={(e) => { e.stopPropagation(); onRemove && onRemove(e); }}
          style={{
            display: 'inline-flex', alignItems: 'center', justifyContent: 'center',
            width: 16, height: 16, marginRight: -3, padding: 0, border: 'none',
            borderRadius: '50%', background: 'transparent', color: 'var(--text-faint)',
            cursor: 'pointer', fontSize: 14, lineHeight: 1,
          }}
        >×</button>
      )}
    </span>
  );
}
