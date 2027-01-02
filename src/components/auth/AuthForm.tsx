import { type FormEvent, useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useAuth } from '../../hooks/useAuth.ts';
import { getAuthFieldError, type AuthField } from './auth-validation.ts';

type AuthVariant = 'login' | 'register';

type AuthFormProps = {
  variant: AuthVariant;
};

export function AuthForm({ variant }: AuthFormProps) {
  const navigate = useNavigate();
  const [nickname, setNickname] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [touched, setTouched] = useState<Record<AuthField, boolean>>({
    nickname: false,
    email: false,
    password: false,
  });
  const [errorVariant, setErrorVariant] = useState<AuthVariant | null>(null);

  const { signIn, signUp, isLoading, error } = useAuth();

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();

    const nicknameError = variant === 'register' ? getAuthFieldError('nickname', nickname) : '';
    const emailError = getAuthFieldError('email', email);
    const passwordError = getAuthFieldError('password', password);

    setTouched({ nickname: true, email: true, password: true });
    setErrorVariant(variant);

    if (nicknameError || emailError || passwordError) {
      return;
    }

    if (variant === 'register') {
      const result = await signUp({
        nickname: nickname.trim(),
        email,
        password,
      });

      if (result) {
        navigate('/profile');
      }
    } else {
      const result = await signIn({ email, password });

      if (result) {
        navigate('/profile');
      }
    }
  }

  function handleBlur(field: AuthField) {
    setTouched((current) => ({ ...current, [field]: true }));
  }

  function handleVariantChange() {
    setTouched({ nickname: false, email: false, password: false });
    setErrorVariant(null);
  }

  const nicknameError =
    variant === 'register' && touched.nickname ? getAuthFieldError('nickname', nickname) : '';
  const emailError = touched.email ? getAuthFieldError('email', email) : '';
  const passwordError = touched.password ? getAuthFieldError('password', password) : '';
  const formError = errorVariant === variant ? error : null;

  return (
    <form className={`auth-form auth-form--${variant}`} onSubmit={handleSubmit} noValidate>
      <label
        className={`form-field auth-nickname-field ${variant === 'register' ? 'is-visible' : 'is-hidden'} ${nicknameError ? 'has-error' : ''}`}
        aria-hidden={variant !== 'register'}
      >
        <span>Nickname</span>
        <input
          type="text"
          name="nickname"
          placeholder="Your nickname"
          autoComplete="nickname"
          value={nickname}
          onChange={(event) => setNickname(event.target.value)}
          onBlur={() => handleBlur('nickname')}
          aria-invalid={Boolean(nicknameError)}
          aria-describedby={nicknameError ? 'register-nickname-error' : undefined}
          minLength={3}
          maxLength={32}
          disabled={variant !== 'register'}
          required={variant === 'register'}
        />
        {nicknameError ? (
          <span className="field-error" id="register-nickname-error">
            {nicknameError}
          </span>
        ) : null}
      </label>

      <label className={`form-field ${emailError ? 'has-error' : ''}`}>
        <span>Email</span>
        <input
          type="email"
          name="email"
          placeholder="you@example.com"
          autoComplete="email"
          value={email}
          onChange={(event) => setEmail(event.target.value)}
          onBlur={() => handleBlur('email')}
          aria-invalid={Boolean(emailError)}
          aria-describedby={emailError ? `${variant}-email-error` : undefined}
          required
        />
        {emailError ? (
          <span className="field-error" id={`${variant}-email-error`}>
            {emailError}
          </span>
        ) : null}
      </label>

      <label className={`form-field ${passwordError ? 'has-error' : ''}`}>
        <span>Password</span>
        <input
          type="password"
          name="password"
          placeholder={variant === 'register' ? 'Minimum 6 characters' : '••••••••'}
          autoComplete={variant === 'register' ? 'new-password' : 'current-password'}
          value={password}
          onChange={(event) => setPassword(event.target.value)}
          onBlur={() => handleBlur('password')}
          aria-invalid={Boolean(passwordError)}
          aria-describedby={passwordError ? `${variant}-password-error` : undefined}
          minLength={6}
          required
        />
        {passwordError ? (
          <span className="field-error" id={`${variant}-password-error`}>
            {passwordError}
          </span>
        ) : null}
      </label>

      {formError ? (
        <p className="form-error" role="alert">
          {formError === 'Email or nickname already exists'
            ? 'Email or nickname already exists'
            : formError}
        </p>
      ) : null}

      <div className="auth-actions">
        <Link
          className="button button--neutral"
          to={variant === 'register' ? '/login' : '/register'}
          onClick={handleVariantChange}
        >
          {variant === 'register' ? 'Log in' : 'Register'}
        </Link>
        <button className="button button--submit" type="submit" disabled={isLoading}>
          {isLoading
            ? variant === 'register'
              ? 'Signing up...'
              : 'Signing in...'
            : variant === 'register'
              ? 'Register'
              : 'Log in'}
        </button>
      </div>
    </form>
  );
}
