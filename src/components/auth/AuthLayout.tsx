import { useLocation } from 'react-router-dom';
import { AuthBackground } from './AuthBackground.tsx';
import { AuthForm } from './AuthForm.tsx';
import { AuthHeading } from './AuthHeading.tsx';

export function AuthLayout() {
  const location = useLocation();
  const variant = location.pathname === '/register' ? 'register' : 'login';
  const titleId = variant === 'register' ? 'register-title' : 'login-title';

  return (
    <main className={`auth-page auth-page--${variant}`}>
      <section className="auth-card" aria-labelledby={titleId}>
        <div className="auth-content">
          <AuthHeading variant={variant} />
          <AuthForm variant={variant} />
        </div>
        <AuthBackground />
      </section>
    </main>
  );
}
