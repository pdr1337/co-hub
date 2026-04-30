export type UserType = "Cliente" | "Dono";

export interface AuthUser {
  id: string;
  nome: string;
  email: string;
  telefone: string;
  tipo: UserType;
  documento: string;
}

export interface LoginPayload {
  email: string;
  senha: string;
}

export interface RegisterPayload {
  nome: string;
  email: string;
  senha: string;
  telefone: string;
  tipo: UserType;
  documento: string;
}

export interface AuthResponse {
  token: string;
  tipo: string;
  expiresIn: number;
  usuario: AuthUser;
}
