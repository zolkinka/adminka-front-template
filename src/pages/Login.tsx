import React, { useCallback, useEffect, useRef, useState } from 'react';
import { observer } from 'mobx-react-lite';
import { useStores } from '@/hooks/useStores';
import { useNavigate, useSearchParams } from 'react-router-dom';
import { AppBaseInput, AppButton } from 'crm-ui';

// Простейший локальный словарь (i18n можно расширить позже)
const dict = {
  ru: {
    title: 'Вход в систему',
    email: 'Email',
    password: 'Пароль',
    remember: 'Запомнить меня',
    submit: 'Войти',
    forgot: 'Забыли пароль?',
    requiredEmail: 'Введите email',
    invalidEmail: 'Неверный формат email',
    requiredPassword: 'Введите пароль',
  },
  en: {
    title: 'Sign In',
    email: 'Email',
    password: 'Password',
    remember: 'Remember me',
    submit: 'Sign In',
    forgot: 'Forgot password?',
    requiredEmail: 'Email is required',
    invalidEmail: 'Invalid email format',
    requiredPassword: 'Password is required',
  }
};

// Пока только ru (можно читать из глобального состояния позже)
const t = (k: keyof typeof dict.ru) => dict.ru[k];

const emailRegex = /^[A-Z0-9._%+-]+@[A-Z0-9.-]+\.[A-Z]{2,}$/i;

interface FormState {
  email: string;
  password: string;
  remember: boolean;
}

interface FormErrors {
  email?: string;
  password?: string;
}

export const Login: React.FC = observer(() => {
  const { authStore } = useStores();
  const navigate = useNavigate();
  const [search] = useSearchParams();
  const redirectParam = search.get('redirect');

  const [form, setForm] = useState<FormState>({ email: '', password: '', remember: false });
  const [errors, setErrors] = useState<FormErrors>({});
  const [touched, setTouched] = useState<{ email: boolean; password: boolean }>({ email: false, password: false });

  const emailRef = useRef<HTMLInputElement | null>(null);
  const passwordRef = useRef<HTMLInputElement | null>(null);

  const validate = useCallback((next: FormState): FormErrors => {
    const e: FormErrors = {};
    if (!next.email.trim()) e.email = t('requiredEmail');
    else if (!emailRegex.test(next.email.trim())) e.email = t('invalidEmail');
    if (!next.password) e.password = t('requiredPassword');
    return e;
  }, []);

  useEffect(() => {
    setErrors(validate(form));
  }, [form, validate]);

  const hasErrors = Object.keys(errors).length > 0;
  const isDirty = form.email !== '' || form.password !== '';

  useEffect(() => {
    if (authStore.isAuthenticated) {
      const to = redirectParam ? decodeURIComponent(redirectParam) : '/dashboard';
      navigate(to, { replace: true });
    }
  }, [authStore.isAuthenticated, navigate, redirectParam]);

  useEffect(() => {
    if (authStore.error && authStore.lastErrorCode === 'INVALID_CREDENTIALS') {
      // Очистка пароля по ТЗ
      setForm(f => ({ ...f, password: '' }));
      if (passwordRef.current) passwordRef.current.focus();
    }
  }, [authStore.error, authStore.lastErrorCode]);

  const handleCheckboxChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const { checked } = e.target;
    setForm(prev => ({ ...prev, remember: checked }));
  };

  const focusFirstError = () => {
    if (errors.email && emailRef.current) {
      emailRef.current.focus();
    } else if (errors.password && passwordRef.current) {
      passwordRef.current.focus();
    }
  };

  const onSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setTouched({ email: true, password: true });
    const currentErrors = validate(form);
    setErrors(currentErrors);
    if (Object.keys(currentErrors).length) {
      focusFirstError();
      return;
    }
    if (authStore.loading) return; // з��щита от двойного клика
    await authStore.login(form.email, form.password, form.remember);
    if (!authStore.isAuthenticated) {
      // При ошибке фокус на первую ошибку или на email
      focusFirstError();
    }
  };

  return (
    <div style={{ minHeight: '100vh', display: 'flex', alignItems: 'center', justifyContent: 'center', background: '#f1f5f9', padding: '16px' }}>
      <form
        aria-labelledby="login-title"
        onSubmit={onSubmit}
        noValidate
        data-testid="login-form"
        style={{ width: '100%', maxWidth: 380, background: '#fff', padding: '32px', borderRadius: 8, boxShadow: '0 4px 16px rgba(0,0,0,0.08)', display: 'flex', flexDirection: 'column', gap: 20 }}
      >
        <h1 id="login-title" style={{ margin: 0, fontSize: 24, textAlign: 'center' }}>{t('title')}</h1>

        {authStore.error && (
          <div data-testid="login-error" role="alert" style={{ color: '#dc2626', fontSize: 14, lineHeight: '18px' }}>
            {authStore.error}
          </div>
        )}

        <AppBaseInput
          label={t('email')}
          value={form.email}
          onChange={(value) => setForm(prev => ({ ...prev, email: String(value) }))}
          onBlur={() => setTouched(prev => ({ ...prev, email: true }))}
          error={touched.email ? errors.email : undefined}
          type="email"
          data-testid="login-email"
        />

        <AppBaseInput
          label={t('password')}
          value={form.password}
          onChange={(value) => setForm(prev => ({ ...prev, password: String(value) }))}
          onBlur={() => setTouched(prev => ({ ...prev, password: true }))}
          error={touched.password ? errors.password : undefined}
          type="password"
          data-testid="login-password"
        />

        <div style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
          <input
            id="remember"
            name="remember"
            type="checkbox"
            checked={form.remember}
            onChange={handleCheckboxChange}
            style={{ cursor: 'pointer' }}
          />
          <label htmlFor="remember" style={{ fontSize: 13 }}>{t('remember')}</label>
        </div>

        <AppButton
          color="primary"
          type="submit"
          data-testid="login-submit"
          disabled={authStore.loading || hasErrors || !isDirty}
        >
          {authStore.loading ? '...' : t('submit')}
        </AppButton>

        <div style={{ textAlign: 'center' }}>
          <a href="#" data-testid="forgot-link" style={{ fontSize: 12, color: '#2563eb', textDecoration: 'none' }}>{t('forgot')}</a>
        </div>
      </form>
    </div>
  );
});

export default Login;