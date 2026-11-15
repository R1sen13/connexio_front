import { type FormEvent, useState } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import { useAuth } from '../hooks/useAuth.ts';

export function RegistrationPage() {
  const navigate = useNavigate();
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');

  const { signUp, isLoading, error } = useAuth();

  async function handleSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();

    const result = await signUp({
      email,
      password,
    });

    if (result !== null) {
      navigate('/profile');
    }
  }

  return (
    <main>
      <div>Register</div>
      <form onSubmit={handleSubmit}>
        <label>
          Email address
          <input
            type="email"
            value={email}
            onChange={(event) => setEmail(event.target.value)}
            required
          />
        </label>

        <label>
          Password
          <input
            type="password"
            value={password}
            onChange={(event) => setPassword(event.target.value)}
          />
          required
        </label>

        {error ? <p>{error}</p> : null}

        <button type="submit" disabled={isLoading}>
          {isLoading ? 'Signing up...' : 'Register'}
        </button>
      </form>

      <Link to="/login">Login</Link>
    </main>
  );
}
