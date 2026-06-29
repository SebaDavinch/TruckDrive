import { useContext, useEffect } from 'react';
import { PageTitleContext } from '../../components/layout/AppShell';
import { Card } from '../../components/ds/Card';
import { Ic }   from '../../components/ds/Ic';

export default function VakPage() {
  const setTitle = useContext(PageTitleContext);
  useEffect(() => setTitle('ВАК', 'Водительская аттестационная комиссия'), [setTitle]);
  return (
    <Card padding="lg" style={{ maxWidth: 480 }}>
      <div style={{ textAlign: 'center', padding: '32px 0', color: 'var(--text-muted)' }}>
        <Ic n="shield-check" s={36} c="var(--text-faint)" />
        <div style={{ marginTop: 12, fontWeight: 700, fontSize: 16, color: 'var(--text-strong)' }}>ВАК — скоро</div>
        <div style={{ marginTop: 6, fontSize: 13.5 }}>Система аттестации водителей находится в разработке.</div>
      </div>
    </Card>
  );
}
