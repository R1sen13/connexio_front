import type {
  AuthenticationData,
  AuthResponse,
  ProfileResponse,
  RegistrationData,
} from '../types/auth.types.ts';
import { httpClient } from './http-client.ts';

export function login(data: AuthenticationData) {
  return httpClient<AuthResponse>('/auth/login', {
    method: 'POST',
    body: data,
  });
}

export function register(data: RegistrationData) {
  return httpClient<AuthResponse>('/auth/register', {
    method: 'POST',
    body: data,
  });
}

export function getProfile() {
  return httpClient<ProfileResponse>('/auth/me');
}

export function refresh() {
  return httpClient<AuthResponse>('/auth/refresh', {
    method: 'POST',
  });
}

export function logout() {
  return httpClient<AuthResponse>('/auth/logout', {
    method: 'POST',
  });
}
