import { useCallback, useState } from 'react';
import type {
  AuthenticationData,
  ChangePasswordData,
  ProfileResponse,
  RegistrationData,
  UpdateProfileData,
} from '../types/auth.types.ts';
import {
  changePassword as changePasswordRequest,
  getProfile,
  login,
  logout,
  register,
  updateProfile as updateProfileRequest,
} from '../api/auth.api.ts';

export function useAuth() {
  const [user, setUser] = useState<ProfileResponse | null>(null);
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const execute = useCallback(async <T>(action: () => Promise<T>): Promise<T | null> => {
    setIsLoading(true);
    setError(null);

    try {
      return await action();
    } catch (error) {
      const message = error instanceof Error ? error.message : 'Unknown error';

      setError(message);
      return null;
    } finally {
      setIsLoading(false);
    }
  }, []);

  const signIn = useCallback(
    async (data: AuthenticationData) => {
      return execute(() => login(data));
    },
    [execute],
  );

  const signUp = useCallback(
    async (data: RegistrationData) => {
      return execute(() => register(data));
    },
    [execute],
  );

  const signOut = useCallback(async () => {
    const result = await execute(logout);

    if (result) {
      setUser(null);
    }

    return result;
  }, [execute]);

  const loadProfile = useCallback(async () => {
    const profile = await execute(getProfile);

    if (profile) {
      setUser(profile);
    }

    return profile;
  }, [execute]);

  const updateProfile = useCallback(
    async (data: UpdateProfileData) => {
      const profile = await execute(() => updateProfileRequest(data));

      if (profile) {
        setUser(profile);
      }

      return profile;
    },
    [execute],
  );

  const changePassword = useCallback(
    (data: ChangePasswordData) => execute(() => changePasswordRequest(data)),
    [execute],
  );

  const clearError = useCallback(() => setError(null), []);

  return {
    user,
    isLoading,
    error,
    isAuthenticated: user !== null,
    signIn,
    signUp,
    signOut,
    loadProfile,
    updateProfile,
    changePassword,
    clearError,
  };
}
