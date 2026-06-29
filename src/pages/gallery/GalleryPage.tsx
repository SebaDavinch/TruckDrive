import { useContext, useEffect, useState } from 'react';
import { PageTitleContext } from '../../components/layout/AppShell';
import { Badge }  from '../../components/ds/Badge';
import { Button } from '../../components/ds/Button';
import { Tabs }   from '../../components/ds/Tabs';
import { Avatar } from '../../components/ds/Avatar';
import { Ic, useLucide } from '../../components/ds/Ic';

interface Photo {
  id: number;
  author: string;
  game: 'ETS2' | 'ATS';
  likes: number;
  liked: boolean;
  comment_count: number;
  title: string;
  bg: string;
}

const PHOTOS: Photo[] = [
  { id: 1,  author: 'IronHauler',    game: 'ETS2', likes: 142, liked: false, comment_count: 18, title: 'Закат над Альпами',           bg: 'linear-gradient(135deg,#1a2a3a,#2a4a6a)' },
  { id: 2,  author: 'NordRunner',    game: 'ETS2', likes: 98,  liked: true,  comment_count: 12, title: 'Берлин в тумане',             bg: 'linear-gradient(135deg,#1a1a2a,#3a3a5a)' },
  { id: 3,  author: 'Route66Pro',    game: 'ATS',  likes: 211, liked: false, comment_count: 29, title: 'Route 66 на рассвете',        bg: 'linear-gradient(135deg,#2a1a0a,#6a4a1a)' },
  { id: 4,  author: 'PolishEagle',   game: 'ETS2', likes: 67,  liked: false, comment_count: 7,  title: 'Варшавский мост',             bg: 'linear-gradient(135deg,#0a1a2a,#1a3a5a)' },
  { id: 5,  author: 'LongHaulKing',  game: 'ATS',  likes: 184, liked: true,  comment_count: 22, title: 'Desert Highway Nevada',       bg: 'linear-gradient(135deg,#3a2a0a,#5a4a1a)' },
  { id: 6,  author: 'SilverArrow',   game: 'ETS2', likes: 76,  liked: false, comment_count: 9,  title: 'Шведские фьорды',             bg: 'linear-gradient(135deg,#0a2a1a,#1a4a3a)' },
  { id: 7,  author: 'AlpineTruck',   game: 'ETS2', likes: 129, liked: false, comment_count: 15, title: 'Перевал Сен-Готард',         bg: 'linear-gradient(135deg,#2a2a2a,#4a4a4a)' },
  { id: 8,  author: 'CaliTruckers',  game: 'ATS',  likes: 93,  liked: true,  comment_count: 11, title: 'LA Port — загрузка',          bg: 'linear-gradient(135deg,#1a0a2a,#3a1a4a)' },
  { id: 9,  author: 'IronHauler',    game: 'ETS2', likes: 158, liked: false, comment_count: 20, title: 'Дождь в Осло',               bg: 'linear-gradient(135deg,#0a1a3a,#1a2a5a)' },
];

const SORT_TABS = ['Популярные', 'Новые'];
const GAME_TABS = ['Все', 'ETS2', 'ATS'];

function PhotoCard({ p, onLike }: { p: Photo; onLike: () => void }) {
  return (
    <div style={{ borderRadius: 'var(--radius-lg)', overflow: 'hidden', border: '1px solid var(--border-subtle)', background: 'var(--surface-card)', cursor: 'pointer' }}>
      {/* Image placeholder */}
      <div style={{ height: 180, background: p.bg, position: 'relative', display: 'flex', alignItems: 'flex-end' }}>
        {/* Game badge */}
        <div style={{ position: 'absolute', top: 10, left: 10 }}>
          <Badge tone={p.game === 'ETS2' ? 'info' : 'warning'} size="sm">{p.game}</Badge>
        </div>
        {/* Watermark */}
        <div style={{ position: 'absolute', bottom: 8, right: 10, fontFamily: 'var(--font-mono)', fontSize: 9, color: 'rgba(255,255,255,0.3)', fontWeight: 700, letterSpacing: '0.1em' }}>TRUCKDRIVE</div>
        {/* Title overlay */}
        <div style={{ padding: '8px 12px', background: 'linear-gradient(to top,rgba(0,0,0,0.7),transparent)', width: '100%' }}>
          <div style={{ fontSize: 13, fontWeight: 700, color: '#fff' }}>{p.title}</div>
        </div>
      </div>
      {/* Footer */}
      <div style={{ display: 'flex', alignItems: 'center', gap: 10, padding: '10px 12px' }}>
        <Avatar name={p.author} size="xs" />
        <span style={{ fontSize: 12.5, color: 'var(--text-muted)', flex: 1 }}>{p.author}</span>
        <button onClick={onLike} style={{ display: 'flex', alignItems: 'center', gap: 5, background: 'transparent', border: 'none', cursor: 'pointer', color: p.liked ? 'var(--red-500)' : 'var(--text-faint)', fontSize: 12.5, fontFamily: 'var(--font-sans)', fontWeight: 600 }}>
          <Ic n={p.liked ? 'heart' : 'heart'} s={14} c={p.liked ? 'var(--red-500)' : 'var(--text-faint)'} />
          {p.likes}
        </button>
        <span style={{ display: 'flex', alignItems: 'center', gap: 4, fontSize: 12.5, color: 'var(--text-faint)' }}>
          <Ic n="message-circle" s={13} c="var(--text-faint)" />
          {p.comment_count}
        </span>
      </div>
    </div>
  );
}

export default function GalleryPage() {
  const setTitle = useContext(PageTitleContext);
  useEffect(() => setTitle('Галерея', 'Скриншоты из ETS2 и ATS'), [setTitle]);
  const [sortIdx, setSortIdx] = useState(0);
  const [gameIdx, setGameIdx] = useState(0);
  const [q, setQ] = useState('');
  const [photos, setPhotos] = useState(PHOTOS);
  useLucide([sortIdx, gameIdx]);

  const game = GAME_TABS[gameIdx];
  let filtered = photos
    .filter(p => game === 'Все' || p.game === game)
    .filter(p => !q || p.title.toLowerCase().includes(q.toLowerCase()) || p.author.toLowerCase().includes(q.toLowerCase()));
  if (sortIdx === 0) filtered = [...filtered].sort((a, b) => b.likes - a.likes);

  const handleLike = (id: number) => {
    setPhotos(prev => prev.map(p => p.id === id ? { ...p, liked: !p.liked, likes: p.liked ? p.likes - 1 : p.likes + 1 } : p));
  };

  return (
    <div style={{ maxWidth: 1100 }}>
      {/* Toolbar */}
      <div style={{ display: 'flex', gap: 10, flexWrap: 'wrap', marginBottom: 16, alignItems: 'center' }}>
        <Tabs tabs={GAME_TABS} active={gameIdx} onChange={setGameIdx} />
        <Tabs tabs={SORT_TABS} active={sortIdx} onChange={setSortIdx} />
        <div style={{ flex: 1, minWidth: 200, position: 'relative' }}>
          <Ic n="search" s={15} c="var(--text-faint)" style={{ position: 'absolute', left: 10, top: '50%', transform: 'translateY(-50%)', pointerEvents: 'none' } as any} />
          <input
            value={q} onChange={e => setQ(e.target.value)}
            placeholder="Поиск по автору или названию…"
            style={{ width: '100%', height: 36, paddingLeft: 34, paddingRight: 12, borderRadius: 'var(--radius-md)', border: '1px solid var(--border-default)', background: 'var(--surface-input)', color: 'var(--text-strong)', fontFamily: 'var(--font-sans)', fontSize: 13, outline: 'none', boxSizing: 'border-box' }}
          />
        </div>
        <Button variant="primary" iconLeft={<Ic n="upload" s={15} />}>Загрузить</Button>
      </div>

      {/* Masonry 3 col */}
      <div style={{ columns: 3, columnGap: 14 }}>
        {filtered.map(p => (
          <div key={p.id} style={{ breakInside: 'avoid', marginBottom: 14 }}>
            <PhotoCard p={p} onLike={() => handleLike(p.id)} />
          </div>
        ))}
        {filtered.length === 0 && (
          <div style={{ padding: '60px 0', textAlign: 'center', color: 'var(--text-faint)', fontSize: 14, columnSpan: 'all' } as any}>
            <Ic n="image-off" s={32} c="var(--text-faint)" />
            <div style={{ marginTop: 10 }}>Фото не найдены</div>
          </div>
        )}
      </div>
    </div>
  );
}
