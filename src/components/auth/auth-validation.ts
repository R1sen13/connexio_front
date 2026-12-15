export type AuthField = 'email' | 'password';

export function getAuthFieldError(field: AuthField, value: string) {
  if (field === 'email') {
    return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(value.trim()) ? '' : 'Invalid email';
  }

  return value.length >= 6 ? '' : 'Invalid password';
}
