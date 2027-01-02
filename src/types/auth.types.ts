export type AuthenticationData = {
  email: string;
  password: string;
};

export type RegistrationData = AuthenticationData & {
  nickname: string;
};

export type AuthResponse = {
  success: boolean;
};

export type ProfileResponse = {
  id: string;
  email: string;
  nickname: string;
  createdAt: string;
};
