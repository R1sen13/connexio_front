export type AuthField = 'nickname' | 'email' | 'password';

export function getAuthFieldError(field: AuthField, value: string) {
  if (field === 'nickname') {
    const length = value.trim().length;

    return length >= 3 && length <= 32 ? '' : 'Nickname must be 3-32 characters';
  }

  if (field === 'email') {
    return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(value.trim()) ? '' : 'Invalid email';
  }

  return value.length >= 6 ? '' : 'Invalid password';
}
