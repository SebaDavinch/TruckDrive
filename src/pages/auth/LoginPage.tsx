import { useState } from 'react';
import { useForm } from 'react-hook-form';
import { Link, useNavigate } from 'react-router-dom';
import { useAuthStore } from '../../store/auth';
import { Button } from '../../components/ds/Button';
import { Input }  from '../../components/ds/Input';

interface FormData { email: string; password: string; }

export default function LoginPage() {
  const { register, handleSubmit, formState: { errors } } = useForm<FormData>();
  const { login } = useAuthStore();
  const navigate = useNavigate();
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);

  const onSubmit = async (data: FormData) => {
    setError(''); setLoading(true);
    try {
      await login(data.email, data.password);
      navigate('/dashboard');
    } catch {
      setError('Неверный email или пароль');
    } finally { setLoading(false); }
  };

  return (
    <div style={{ minHeight: '100svh', display: 'flex', alignItems: 'center', justifyContent: 'center', background: 'var(--bg-page)', padding: 16 }}>
      <div style={{ width: '100%', maxWidth: 400 }}>
        {/* Logo */}
        <div style={{ textAlign: 'center', marginBottom: 32 }}>
          <div style={{ fontFamily: 'var(--font-display)', fontWeight: 800, fontSize: 32, color: 'var(--orange-500)', letterSpacing: '-0.01em' }}>
            TruckDrive
          </div>
          <div style={{ color: 'var(--text-muted)', fontSize: 14, marginTop: 6 }}>Войдите в аккаунт</div>
        </div>

        {/* Card */}
        <div style={{ background: 'var(--surface-card)', border: '1px solid var(--border-subtle)', borderRadius: 'var(--radius-lg)', padding: 28, boxShadow: 'var(--shadow-md)' }}>
          <form onSubmit={handleSubmit(onSubmit)} style={{ display: 'flex', flexDirection: 'column', gap: 16 }}>
            <Input
              label="Email"
              type="email"
              placeholder="you@example.com"
              error={errors.email?.message}
              {...register('email', { required: 'Обязательное поле' })}
            />
            <Input
              label="Пароль"
              type="password"
              placeholder="••••••••"
              error={errors.password?.message}
              {...register('password', { required: 'Обязательное поле' })}
            />

            {error && (
              <div style={{ fontSize: 13, color: 'var(--red-600)', background: 'var(--red-100)', padding: '8px 12px', borderRadius: 'var(--radius-sm)' }}>
                {error}
              </div>
            )}

            <Button type="submit" fullWidth disabled={loading} style={{ marginTop: 4 }}>
              {loading ? 'Входим…' : 'Войти'}
            </Button>
          </form>
        </div>

        <p style={{ textAlign: 'center', fontSize: 13, color: 'var(--text-muted)', marginTop: 20 }}>
          Нет аккаунта?{' '}
          <Link to="/register" style={{ color: 'var(--orange-500)', fontWeight: 600, textDecoration: 'none' }}>
            Зарегистрироваться
          </Link>
        </p>
      </div>
    </div>
  );
}
