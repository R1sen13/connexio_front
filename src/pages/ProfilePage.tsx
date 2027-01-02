import { useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { useAuth } from '../hooks/useAuth.ts';

export function ProfilePage() {
  const navigate = useNavigate();
  const { user, isLoading, loadProfile, signOut } = useAuth();

  useEffect(() => {
    let isMounted = true;

    void loadProfile().then((profile) => {
      if (isMounted && !profile) {
        navigate('/login', { replace: true });
      }
    });

    return () => {
      isMounted = false;
    };
  }, [loadProfile, navigate]);

  async function handleLogout() {
    const result = await signOut();

    if (result) {
      navigate('/login', { replace: true });
    }
  }

  if (!user) {
    return (
      <main className="profile-page profile-page--loading">
        <p>Loading profile...</p>
      </main>
    );
  }

  return (
    <main className="profile-page">
      <aside className="profile-sidebar">
        <button className="profile-brand" type="button" onClick={() => navigate('/profile')}>
          Connexio.
        </button>

        <div className="profile-sidebar-actions">
          <button
            className="profile-button profile-button--danger"
            type="button"
            onClick={handleLogout}
            disabled={isLoading}
          >
            Log out
          </button>
          <button className="profile-button" type="button" disabled>
            Settings
          </button>
        </div>
      </aside>

      <section className="profile-main" aria-labelledby="profile-title">
        <img className="profile-cubes" src="/right-cube-group.svg" alt="" />

        <div className="profile-content">
          <h1 id="profile-title">Profile</h1>

          <div className="profile-avatar-row">
            <div className="profile-avatar" aria-label="Avatar placeholder" role="img" />
            <div className="profile-avatar-actions">
              <button className="profile-button" type="button" disabled>
                Change avatar
              </button>
              <button className="profile-button profile-button--danger" type="button" disabled>
                Remove avatar
              </button>
            </div>
          </div>

          <div className="profile-fields">
            <div className="profile-field">
              <span>Nickname</span>
              <output>{user.nickname}</output>
            </div>
            <div className="profile-field">
              <span>Email</span>
              <output>{user.email}</output>
            </div>
          </div>

          <div className="profile-actions">
            <button className="profile-button" type="button" disabled>
              Change info
            </button>
            <button className="profile-button" type="button" disabled>
              Change password
            </button>
          </div>
        </div>
      </section>
    </main>
  );
}
