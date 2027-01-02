import { type FormEvent, useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useAuth } from '../hooks/useAuth.ts';

type ProfileModal = 'info' | 'password' | null;

export function ProfilePage() {
  const navigate = useNavigate();
  const {
    user,
    isLoading,
    error,
    loadProfile,
    signOut,
    updateProfile,
    changePassword,
    clearError,
  } = useAuth();
  const [isSidebarCollapsed, setIsSidebarCollapsed] = useState(false);
  const [modal, setModal] = useState<ProfileModal>(null);
  const [nickname, setNickname] = useState('');
  const [email, setEmail] = useState('');
  const [currentPassword, setCurrentPassword] = useState('');
  const [newPassword, setNewPassword] = useState('');
  const [confirmPassword, setConfirmPassword] = useState('');
  const [modalError, setModalError] = useState<string | null>(null);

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

  function openModal(nextModal: Exclude<ProfileModal, null>) {
    clearError();
    setModalError(null);
    setModal(nextModal);

    if (nextModal === 'info' && user) {
      setNickname(user.nickname);
      setEmail(user.email);
    }
  }

  function closeModal() {
    setModal(null);
    setModalError(null);
    setCurrentPassword('');
    setNewPassword('');
    setConfirmPassword('');
  }

  async function handleInfoSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();

    const profile = await updateProfile({
      nickname: nickname.trim(),
      email: email.trim(),
    });

    if (profile) {
      closeModal();
    }
  }

  async function handlePasswordSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();

    if (newPassword.length < 6) {
      setModalError('New password must contain at least 6 characters.');
      return;
    }

    if (newPassword !== confirmPassword) {
      setModalError('New passwords do not match.');
      return;
    }

    const result = await changePassword({
      password: currentPassword,
      newPassword,
    });

    if (result) {
      closeModal();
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
    <main className={`profile-page${isSidebarCollapsed ? ' profile-page--collapsed' : ''}`}>
      <aside className="profile-sidebar">
        <div className="profile-sidebar-header">
          <button className="profile-brand" type="button" onClick={() => navigate('/profile')}>
            Connexio.
          </button>
          <button
            className="profile-sidebar-toggle"
            type="button"
            aria-label={isSidebarCollapsed ? 'Expand sidebar' : 'Collapse sidebar'}
            onClick={() => setIsSidebarCollapsed((collapsed) => !collapsed)}
          >
            <img
              src="/closing-sidebar-icon.svg"
              alt=""
              className={isSidebarCollapsed ? 'is-reversed' : ''}
            />
          </button>
        </div>

        <div className="profile-sidebar-bottom">
          <button
            className="profile-sidebar-user"
            type="button"
            aria-label={`Open ${user.nickname} profile`}
            onClick={() => navigate('/profile')}
          >
            <div className="profile-sidebar-avatar" aria-label="Avatar placeholder" role="img" />
            <span className="profile-sidebar-nickname">{user.nickname}</span>
          </button>

          <div className="profile-sidebar-actions">
            <button
              className="button button--danger profile-sidebar-button"
              type="button"
              onClick={handleLogout}
              disabled={isLoading}
            >
              <span className="profile-button-label">Log out</span>
              <img className="profile-button-icon" src="/log-out-button.svg" alt="" />
            </button>
            <button className="button button--neutral profile-sidebar-button" type="button">
              <span className="profile-button-label">Settings</span>
              <span className="profile-button-icon" aria-hidden="true">
                ⚙
              </span>
            </button>
          </div>
        </div>
      </aside>

      <section className="profile-main" aria-labelledby="profile-title">
        <div className="profile-content">
          <h1 id="profile-title">Profile</h1>

          <div className="profile-avatar-row">
            <div className="profile-avatar" aria-label="Avatar placeholder" role="img" />
            <div className="profile-avatar-actions">
              <button className="button button--submit" type="button" disabled>
                Change avatar
              </button>
              <button className="button button--danger" type="button" disabled>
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
            <button
              className="button button--submit"
              type="button"
              onClick={() => openModal('info')}
            >
              Change info
            </button>
            <button
              className="button button--neutral"
              type="button"
              onClick={() => openModal('password')}
            >
              Change password
            </button>
          </div>
        </div>
      </section>

      {modal && (
        <div className="profile-modal-backdrop" role="presentation" onMouseDown={closeModal}>
          <section
            className="profile-modal"
            role="dialog"
            aria-modal="true"
            aria-labelledby="profile-modal-title"
            onMouseDown={(event) => event.stopPropagation()}
          >
            <div className="profile-modal-header">
              <h2 id="profile-modal-title">
                {modal === 'info' ? 'Change info' : 'Change password'}
              </h2>
              <button className="profile-modal-close" type="button" onClick={closeModal}>
                ×
              </button>
            </div>

            <form
              className="profile-modal-form"
              noValidate
              onSubmit={modal === 'info' ? handleInfoSubmit : handlePasswordSubmit}
            >
              {modal === 'info' ? (
                <>
                  <label className="profile-modal-field">
                    Nickname
                    <input
                      value={nickname}
                      onChange={(event) => setNickname(event.target.value)}
                      minLength={3}
                      maxLength={32}
                      required
                    />
                  </label>
                  <label className="profile-modal-field">
                    Email
                    <input
                      type="email"
                      value={email}
                      onChange={(event) => setEmail(event.target.value)}
                      required
                    />
                  </label>
                </>
              ) : (
                <>
                  <label className="profile-modal-field">
                    Current password
                    <input
                      type="password"
                      value={currentPassword}
                      onChange={(event) => setCurrentPassword(event.target.value)}
                      required
                    />
                  </label>
                  <label className="profile-modal-field">
                    New password
                    <input
                      type="password"
                      value={newPassword}
                      onChange={(event) => setNewPassword(event.target.value)}
                      minLength={6}
                      required
                    />
                  </label>
                  <label className="profile-modal-field">
                    Repeat new password
                    <input
                      type="password"
                      value={confirmPassword}
                      onChange={(event) => setConfirmPassword(event.target.value)}
                      required
                    />
                  </label>
                </>
              )}

              {(modalError || error) && (
                <p className="profile-modal-error">{modalError || error}</p>
              )}
              <button
                className="button button--submit profile-modal-submit"
                type="submit"
                disabled={isLoading}
              >
                Save changes
              </button>
            </form>
          </section>
        </div>
      )}
    </main>
  );
}
