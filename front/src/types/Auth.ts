export interface AuthUser {
  id: number;
  fullName: string;
  email: string;
  role: "ADMIN" | "ORGANIZER" | "PARTICIPANT" | "VALIDATOR";
}

export interface LoginResponse {
  token: string;
  user: AuthUser;
}
