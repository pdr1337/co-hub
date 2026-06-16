import { api } from "./api";
import type { AuthUser } from "../types/auth";

export interface UpdateProfilePayload {
    nome: string;
    telefone: string;
    documento: string;
    email: string;
    tipo: string;
}

export async function updateProfileRequest(payload: UpdateProfilePayload) {
    const response = await api.put<AuthUser>("/api/users/me", payload);
    return response.data;
}

export async function deleteProfileRequest() {
    const response = await api.delete<{ message: string }>("/api/users/me");
    return response.data;
}
