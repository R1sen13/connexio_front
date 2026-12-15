import { type FormEvent, useState } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import { useAuth } from '../hooks/useAuth.ts';
import { getAuthFieldError, type AuthField } from '../components/auth/auth-validation.ts';

export function LoginPage() {
  const navigate = useNavigate();
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [touched, setTouched] = useState<Record<AuthField, boolean>>({
    email: false,
    password: false,
  });

  const { signIn, isLoading, error } = useAuth();

  async function handleSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();

    const emailError = getAuthFieldError('email', email);
    const passwordError = getAuthFieldError('password', password);

    setTouched({ email: true, password: true });

    if (emailError || passwordError) {
      return;
    }

    const result = await signIn({
      email,
      password,
    });

    if (result !== null) {
      navigate('/profile');
    }
  }

  const emailError = touched.email ? getAuthFieldError('email', email) : '';
  const passwordError = touched.password ? getAuthFieldError('password', password) : '';
  const formError = error === 'Invalid credentials' ? 'Invalid email or password' : error;

  function handleBlur(field: AuthField) {
    setTouched((current) => ({ ...current, [field]: true }));
  }

  return (
    <main className="auth-page">
      <div className="connection-lines" aria-hidden="true">
        <span className="connection-line connection-line-one" />
        <span className="connection-line connection-line-two" />
        <span className="connection-line connection-line-three" />
        <span className="connection-line connection-line-four" />
      </div>
      <section className="auth-card" aria-labelledby="login-title">
        <div className="auth-heading">
          <h1 id="login-title">Connexio</h1>
          <p className="auth-subtitle">
            Bring your ideas and knowledge together in one connected space.
          </p>
        </div>

        <form className="auth-form" onSubmit={handleSubmit}>
          <label className={`form-field ${emailError ? 'has-error' : ''}`}>
            <span>Email address</span>
            <input
              type="email"
              name="email"
              placeholder="you@example.com"
              autoComplete="email"
              value={email}
              onChange={(event) => setEmail(event.target.value)}
              onBlur={() => handleBlur('email')}
              aria-invalid={Boolean(emailError)}
              aria-describedby={emailError ? 'login-email-error' : undefined}
              required
            />
            {emailError ? (
              <span className="field-error" id="login-email-error">
                {emailError}
              </span>
            ) : null}
          </label>

          <label className={`form-field ${passwordError ? 'has-error' : ''}`}>
            <span>Password</span>
            <input
              type="password"
              name="password"
              placeholder="••••••••"
              autoComplete="current-password"
              value={password}
              onChange={(event) => setPassword(event.target.value)}
              onBlur={() => handleBlur('password')}
              aria-invalid={Boolean(passwordError)}
              aria-describedby={passwordError ? 'login-password-error' : undefined}
              required
            />
            {passwordError ? (
              <span className="field-error" id="login-password-error">
                {passwordError}
              </span>
            ) : null}
          </label>

          {formError ? (
            <p className="form-error" role="alert">
              {formError}
            </p>
          ) : null}

          <button className="auth-submit" type="submit" disabled={isLoading}>
            {isLoading ? 'Signing in...' : 'Login'}
          </button>
        </form>

        <p className="auth-switch">
          Don't have an account? <Link to="/register">Create an account</Link>
        </p>
      </section>
    </main>
  );
}
