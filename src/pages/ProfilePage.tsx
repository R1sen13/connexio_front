import { useEffect } from 'react';
import { useAuth } from '../hooks/useAuth.ts';

export function ProfilePage() {
  const { user, loadProfile, isLoading, error } = useAuth();
  useEffect(() => {
    async function loadUser() {
      await loadProfile();
    }

    void loadUser();
  }, [loadProfile]);

  return (
    <main>
      {isLoading ? (
        <div>Loading...</div>
      ) : (
        <div>
          <h1>Profile Page #{user?.id}</h1>
          <h2>Email: {user?.email}</h2>
          <h2>Signed up: {user?.createdAt}</h2>
        </div>
      )}
      {error ? <p>{error}</p> : null}
    </main>
  );
}
