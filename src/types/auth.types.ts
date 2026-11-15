export type AuthenticationData = {
  email: string;
  password: string;
};

export type AuthResponse = {
  success: boolean;
};

export type ProfileResponse = {
  id: string;
  email: string;
  createdAt: string;
};
