import React from 'react';

interface ProgressProps extends React.HTMLAttributes<HTMLDivElement> {
  value?: number;
  max?: number;
  tone?: 'accent' | 'success' | 'warning' | 'danger' | 'dark';
  size?: 'sm' | 'md' | 'lg';
  label?: React.ReactNode;
  showValue?: boolean;
  striped?: boolean;
}

export function Progress({
  value = 0,
  max = 100,
  tone = 'accent',
  size = 'md',
  label = null,
  showValue = false,
  striped = false,
  style = {},
  ...rest
}: ProgressProps) {
  const pct = Math.max(0, Math.min(100, (value / max) * 100));
  const heights = { sm: 6, md: 9, lg: 14 };
  const h = heights[size] || 9;
  const colors = {
    accent: 'var(--accent)', success: 'var(--green-500)',
    warning: 'var(--amber-500)', danger: 'var(--red-500)', dark: 'var(--ink-900)',
  };
  const fill = colors[tone] || colors.accent;

  return (
    <div style={{ ...style }} {...rest}>
      {(label || showValue) && (
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 6 }}>
          {label && <span style={{ fontSize: 12.5, fontWeight: 600, color: 'var(--text-body)' }}>{label}</span>}
          {showValue && <span style={{ fontFamily: 'var(--font-mono)', fontSize: 12.5, fontWeight: 700, color: 'var(--text-strong)' }}>{Math.round(pct)}%</span>}
        </div>
      )}
      <div style={{ height: h, borderRadius: 'var(--radius-pill)', background: 'var(--ink-150)', overflow: 'hidden' }}>
        <div style={{
          width: pct + '%', height: '100%', borderRadius: 'var(--radius-pill)',
          background: striped
            ? `repeating-linear-gradient(45deg, ${fill} 0, ${fill} 7px, color-mix(in srgb, ${fill} 78%, #000) 7px, color-mix(in srgb, ${fill} 78%, #000) 14px)`
            : fill,
          transition: 'width var(--dur-slow) var(--ease-out)',
        }} />
      </div>
    </div>
  );
}
