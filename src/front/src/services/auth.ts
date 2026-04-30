import { AxiosError } from "axios";
import { api } from "./api";
import type { AuthResponse, AuthUser, LoginPayload, RegisterPayload } from "../types/auth";

export async function loginRequest(payload: LoginPayload) {
  const response = await api.post<AuthResponse>("/api/auth/login", payload);
  return response.data;
}

export async function registerRequest(payload: RegisterPayload) {
  const response = await api.post<AuthUser>("/api/auth/register", payload);
  return response.data;
}

export async function logoutRequest() {
  const response = await api.post<{ message: string }>("/api/auth/logout");
  return response.data;
}

export async function meRequest() {
  const response = await api.get<AuthUser>("/api/users/me");
  return response.data;
}

export function getApiErrorMessage(error: unknown, fallback: string) {
  if (error instanceof AxiosError) {
    return error.response?.data?.message ?? fallback;
  }

  return fallback;
}
