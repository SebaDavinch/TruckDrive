import React from 'react';

/**
 * Table — data grid for fleets, drivers, leaderboards.
 * columns: [{ key, header, width, align, render }]
 */
export function Table({
  columns = [],
  rows = [],
  rowKey = (r, i) => r.id ?? i,
  onRowClick,
  dense = false,
  style = {},
  ...rest
}) {
  const [hoverIdx, setHoverIdx] = React.useState(-1);
  const padY = dense ? 9 : 13;

  return (
    <div style={{
      border: '1px solid var(--border-subtle)', borderRadius: 'var(--radius-lg)',
      overflow: 'hidden', background: 'var(--surface-card)', ...style,
    }} {...rest}>
      <table style={{ width: '100%', borderCollapse: 'collapse', fontFamily: 'var(--font-sans)' }}>
        <thead>
          <tr style={{ background: 'var(--ink-50)' }}>
            {columns.map(col => (
              <th key={col.key} style={{
                textAlign: col.align || 'left', padding: `10px 14px`, width: col.width,
                fontSize: 11, fontWeight: 700, letterSpacing: '0.06em', textTransform: 'uppercase',
                color: 'var(--text-muted)', borderBottom: '1px solid var(--border-subtle)', whiteSpace: 'nowrap',
              }}>{col.header}</th>
            ))}
          </tr>
        </thead>
        <tbody>
          {rows.map((row, i) => (
            <tr
              key={rowKey(row, i)}
              onMouseEnter={() => setHoverIdx(i)} onMouseLeave={() => setHoverIdx(-1)}
              onClick={onRowClick ? () => onRowClick(row, i) : undefined}
              style={{
                background: hoverIdx === i && onRowClick ? 'var(--ink-25)' : 'transparent',
                cursor: onRowClick ? 'pointer' : 'default',
                transition: 'background var(--dur-fast)',
              }}
            >
              {columns.map(col => (
                <td key={col.key} style={{
                  textAlign: col.align || 'left', padding: `${padY}px 14px`,
                  fontSize: 14, color: 'var(--text-body)',
                  borderBottom: i === rows.length - 1 ? 'none' : '1px solid var(--border-subtle)',
                  verticalAlign: 'middle',
                }}>
                  {col.render ? col.render(row[col.key], row, i) : row[col.key]}
                </td>
              ))}
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}
