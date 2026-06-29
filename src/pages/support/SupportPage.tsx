import { useState } from 'react';
import { Helmet } from 'react-helmet-async';
import { useForm } from 'react-hook-form';
import { useNavigate } from 'react-router-dom';
import { Ic, useLucide } from '../../components/ds/Ic';
import { Button } from '../../components/ds/Button';
import { useAuthStore } from '../../store/auth';
import { MarketingNav, MarketingFooter } from '../landing/LandingPage';

/* ──────────── types ──────────── */

type Category = 'technical' | 'general' | 'complaint';
type Priority  = 'low' | 'normal' | 'high';

interface TicketForm {
  subject: string;
  category: Category;
  priority: Priority;
  body: string;
}

/* ──────────── form field styles ──────────── */

const inputBase: React.CSSProperties = {
  width: '100%',
  padding: '11px 14px',
  background: 'rgba(255,255,255,0.04)',
  border: '1px solid rgba(255,255,255,0.12)',
  borderRadius: 10,
  color: '#fff',
  fontSize: 14,
  fontFamily: 'var(--font-sans)',
  outline: 'none',
  boxSizing: 'border-box',
};

const labelStyle: React.CSSProperties = {
  display: 'block',
  fontSize: 13,
  fontWeight: 600,
  color: 'rgba(255,255,255,0.65)',
  marginBottom: 8,
};

const errorStyle: React.CSSProperties = {
  fontSize: 12,
  color: '#f87171',
  marginTop: 6,
};

/* ──────────── component ──────────── */

export default function SupportPage() {
  useLucide([]);
  const { user, isAuth } = useAuthStore();
  const navigate = useNavigate();
  const [submitted, setSubmitted] = useState(false);
  const [submitError, setSubmitError] = useState<string | null>(null);

  const {
    register,
    handleSubmit,
    formState: { errors, isSubmitting },
  } = useForm<TicketForm>({
    defaultValues: { category: 'general', priority: 'normal' },
  });

  const onSubmit = async (data: TicketForm) => {
    setSubmitError(null);
    try {
      const res = await fetch('http://localhost:8000/api/tickets/', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          driver:   user!.id,
          subject:  data.subject,
          category: data.category,
          priority: data.priority,
          body:     data.body,
        }),
      });
      if (!res.ok) throw new Error(`HTTP ${res.status}`);
      setSubmitted(true);
    } catch (err) {
      setSubmitError(err instanceof Error ? err.message : 'Неизвестная ошибка');
    }
  };

  return (
    <>
      <Helmet>
        <title>Поддержка — TruckDrive</title>
        <meta name="description" content="Создайте тикет поддержки TruckDrive. Мы поможем с техническими вопросами и жалобами." />
      </Helmet>
      <div style={{ minHeight: '100vh', background: '#080A0F', color: '#fff', fontFamily: 'var(--font-sans)' }}>
        <MarketingNav />

        {/* Hero */}
        <div style={{ background: '#080A0F', borderBottom: '1px solid rgba(255,255,255,0.06)', position: 'relative', overflow: 'hidden' }}>
          <div style={{ position: 'absolute', inset: 0, pointerEvents: 'none', backgroundImage: 'radial-gradient(600px 300px at 50% -20%, rgba(255,107,26,0.09), transparent 60%)' }} />
          <div style={{ maxWidth: 720, margin: '0 auto', padding: '56px 32px 48px', textAlign: 'center', position: 'relative', zIndex: 1 }}>
            <div style={{ display: 'inline-flex', alignItems: 'center', gap: 8, padding: '4px 14px', borderRadius: 99, background: 'rgba(255,107,26,0.1)', border: '1px solid rgba(255,107,26,0.2)', marginBottom: 20 }}>
              <Ic n="life-buoy" s={14} c="var(--orange-400)" />
              <span style={{ fontSize: 12.5, fontWeight: 700, color: 'var(--orange-400)', letterSpacing: '0.04em' }}>ПОДДЕРЖКА</span>
            </div>
            <h1 style={{ fontFamily: 'var(--font-display)', fontWeight: 900, fontSize: 48, lineHeight: 1.05, letterSpacing: '-0.03em', color: '#fff', margin: '0 0 16px' }}>
              Создать тикет
            </h1>
            <p style={{ fontSize: 16, color: 'rgba(255,255,255,0.45)', margin: 0, lineHeight: 1.6 }}>
              Опишите проблему — мы ответим в течение 24 часов.
            </p>
          </div>
        </div>

        {/* content */}
        <div style={{ maxWidth: 640, margin: '0 auto', padding: '48px 32px 80px' }}>

          {/* not authed */}
          {!isAuth && (
            <div style={{ textAlign: 'center', padding: '64px 32px', borderRadius: 16, border: '1px solid rgba(255,255,255,0.08)', background: 'rgba(255,255,255,0.02)' }}>
              <div style={{ width: 56, height: 56, borderRadius: 14, background: 'rgba(255,107,26,0.1)', display: 'grid', placeItems: 'center', margin: '0 auto 20px' }}>
                <Ic n="lock" s={26} c="var(--orange-400)" />
              </div>
              <h2 style={{ fontFamily: 'var(--font-display)', fontSize: 24, fontWeight: 800, color: '#fff', margin: '0 0 10px' }}>
                Требуется вход
              </h2>
              <p style={{ fontSize: 15, color: 'rgba(255,255,255,0.45)', margin: '0 0 28px', lineHeight: 1.6 }}>
                Войдите в аккаунт, чтобы отправить тикет поддержки.
              </p>
              <Button variant="primary" size="lg" iconRight={<Ic n="arrow-right" s={18} />} onClick={() => navigate('/login')}>
                Войти
              </Button>
            </div>
          )}

          {/* success state */}
          {isAuth && submitted && (
            <div style={{ textAlign: 'center', padding: '64px 32px', borderRadius: 16, border: '1px solid rgba(30,215,96,0.2)', background: 'rgba(30,215,96,0.05)' }}>
              <div style={{ width: 56, height: 56, borderRadius: 14, background: 'rgba(30,215,96,0.1)', display: 'grid', placeItems: 'center', margin: '0 auto 20px' }}>
                <Ic n="circle-check" s={28} c="#1ED760" />
              </div>
              <h2 style={{ fontFamily: 'var(--font-display)', fontSize: 26, fontWeight: 800, color: '#fff', margin: '0 0 12px' }}>
                Тикет отправлен
              </h2>
              <p style={{ fontSize: 15, color: 'rgba(255,255,255,0.5)', margin: '0 0 28px', lineHeight: 1.6 }}>
                Мы получили ваш запрос и ответим в течение 24 часов. Следите за обновлениями в профиле.
              </p>
              <Button variant="secondary" size="md" onClick={() => navigate('/dashboard')}>
                Перейти в дашборд
              </Button>
            </div>
          )}

          {/* form */}
          {isAuth && !submitted && (
            <form onSubmit={handleSubmit(onSubmit)} style={{ display: 'flex', flexDirection: 'column', gap: 22 }}>

              {/* subject */}
              <div>
                <label style={labelStyle} htmlFor="subject">Тема обращения</label>
                <input
                  id="subject"
                  type="text"
                  placeholder="Кратко опишите проблему..."
                  style={{ ...inputBase, borderColor: errors.subject ? 'rgba(248,113,113,0.5)' : 'rgba(255,255,255,0.12)' }}
                  {...register('subject', { required: 'Укажите тему', minLength: { value: 5, message: 'Минимум 5 символов' } })}
                />
                {errors.subject && <div style={errorStyle}>{errors.subject.message}</div>}
              </div>

              {/* category */}
              <div>
                <label style={labelStyle} htmlFor="category">Категория</label>
                <select
                  id="category"
                  style={{ ...inputBase, appearance: 'none', cursor: 'pointer', borderColor: errors.category ? 'rgba(248,113,113,0.5)' : 'rgba(255,255,255,0.12)' }}
                  {...register('category', { required: true })}
                >
                  <option value="technical">Техническая проблема</option>
                  <option value="general">Общий вопрос</option>
                  <option value="complaint">Жалоба</option>
                </select>
              </div>

              {/* priority */}
              <div>
                <label style={labelStyle}>Приоритет</label>
                <div style={{ display: 'flex', gap: 10 }}>
                  {([['low', 'Низкий'], ['normal', 'Обычный'], ['high', 'Высокий']] as [Priority, string][]).map(([val, label]) => (
                    <label key={val} style={{ flex: 1, cursor: 'pointer' }}>
                      <input type="radio" value={val} style={{ display: 'none' }} {...register('priority')} />
                      <PriorityCard value={val} label={label} />
                    </label>
                  ))}
                </div>
              </div>

              {/* body */}
              <div>
                <label style={labelStyle} htmlFor="body">Описание проблемы</label>
                <textarea
                  id="body"
                  rows={6}
                  placeholder="Опишите проблему подробно. Что произошло? Когда? Как воспроизвести?"
                  style={{ ...inputBase, resize: 'vertical', borderColor: errors.body ? 'rgba(248,113,113,0.5)' : 'rgba(255,255,255,0.12)' }}
                  {...register('body', { required: 'Опишите проблему', minLength: { value: 20, message: 'Минимум 20 символов' } })}
                />
                {errors.body && <div style={errorStyle}>{errors.body.message}</div>}
              </div>

              {submitError && (
                <div style={{ padding: '12px 16px', borderRadius: 10, background: 'rgba(248,113,113,0.1)', border: '1px solid rgba(248,113,113,0.25)', color: '#f87171', fontSize: 14 }}>
                  Ошибка при отправке: {submitError}
                </div>
              )}

              <Button
                variant="primary"
                size="lg"
                iconRight={<Ic n="send" s={17} />}
                disabled={isSubmitting}
              >
                {isSubmitting ? 'Отправка...' : 'Отправить тикет'}
              </Button>
            </form>
          )}
        </div>

        <MarketingFooter />
      </div>
    </>
  );
}

/* ──────────── priority card ──────────── */

interface PriorityCardProps { value: Priority; label: string }
function PriorityCard({ value, label }: PriorityCardProps) {
  const icons: Record<Priority, string> = { low: 'arrow-down', normal: 'minus', high: 'arrow-up' };
  const colors: Record<Priority, string> = { low: '#60a5fa', normal: '#fbbf24', high: '#f87171' };
  return (
    <div style={{ padding: '12px 14px', borderRadius: 10, border: '1px solid rgba(255,255,255,0.1)', background: 'rgba(255,255,255,0.03)', display: 'flex', alignItems: 'center', gap: 10, userSelect: 'none' }}>
      <div style={{ width: 32, height: 32, borderRadius: 8, background: `${colors[value]}18`, display: 'grid', placeItems: 'center', flexShrink: 0 }}>
        <Ic n={icons[value]} s={16} c={colors[value]} />
      </div>
      <span style={{ fontSize: 13.5, fontWeight: 600, color: 'rgba(255,255,255,0.75)' }}>{label}</span>
    </div>
  );
}
