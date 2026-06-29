import { useState } from 'react';
import { useForm } from 'react-hook-form';
import { Link, useNavigate } from 'react-router-dom';
import { useAuthStore } from '../../store/auth';
import { Button } from '../../components/ds/Button';
import { Input }  from '../../components/ds/Input';

interface FormData {
  username: string; email: string; password: string; passwordConfirm: string;
}

export default function RegisterPage() {
  const { register, handleSubmit, watch, formState: { errors } } = useForm<FormData>();
  const { register: registerUser } = useAuthStore();
  const navigate = useNavigate();
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);

  const onSubmit = async (data: FormData) => {
    setError(''); setLoading(true);
    try {
      await registerUser(data);
      navigate('/dashboard');
    } catch (e: any) {
      setError(e?.message ?? 'Ошибка при регистрации');
    } finally { setLoading(false); }
  };

  return (
    <div style={{ minHeight: '100svh', display: 'flex', alignItems: 'center', justifyContent: 'center', background: 'var(--bg-page)', padding: 16 }}>
      <div style={{ width: '100%', maxWidth: 400 }}>
        <div style={{ textAlign: 'center', marginBottom: 32 }}>
          <div style={{ fontFamily: 'var(--font-display)', fontWeight: 800, fontSize: 32, color: 'var(--orange-500)', letterSpacing: '-0.01em' }}>
            TruckDrive
          </div>
          <div style={{ color: 'var(--text-muted)', fontSize: 14, marginTop: 6 }}>Создайте аккаунт</div>
        </div>

        <div style={{ background: 'var(--surface-card)', border: '1px solid var(--border-subtle)', borderRadius: 'var(--radius-lg)', padding: 28, boxShadow: 'var(--shadow-md)' }}>
          <form onSubmit={handleSubmit(onSubmit)} style={{ display: 'flex', flexDirection: 'column', gap: 16 }}>
            <Input
              label="Никнейм"
              placeholder="TruckerPro"
              error={errors.username?.message}
              {...register('username', { required: 'Обязательное поле', minLength: { value: 3, message: 'Минимум 3 символа' } })}
            />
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
              {...register('password', { required: 'Обязательное поле', minLength: { value: 8, message: 'Минимум 8 символов' } })}
            />
            <Input
              label="Повторите пароль"
              type="password"
              placeholder="••••••••"
              error={errors.passwordConfirm?.message}
              {...register('passwordConfirm', {
                required: 'Обязательное поле',
                validate: v => v === watch('password') || 'Пароли не совпадают',
              })}
            />

            {error && (
              <div style={{ fontSize: 13, color: 'var(--red-600)', background: 'var(--red-100)', padding: '8px 12px', borderRadius: 'var(--radius-sm)' }}>
                {error}
              </div>
            )}

            <Button type="submit" fullWidth disabled={loading} style={{ marginTop: 4 }}>
              {loading ? 'Создаём…' : 'Создать аккаунт'}
            </Button>
          </form>
        </div>

        <p style={{ textAlign: 'center', fontSize: 13, color: 'var(--text-muted)', marginTop: 20 }}>
          Уже есть аккаунт?{' '}
          <Link to="/login" style={{ color: 'var(--orange-500)', fontWeight: 600, textDecoration: 'none' }}>
            Войти
          </Link>
        </p>
      </div>
    </div>
  );
}
