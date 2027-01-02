export type AuthenticationData = {
  email: string;
  password: string;
};

export type RegistrationData = AuthenticationData & {
  nickname: string;
};

export type UpdateProfileData = {
  email: string;
  nickname: string;
};

export type ChangePasswordData = {
  password: string;
  newPassword: string;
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
