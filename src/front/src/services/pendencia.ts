import { api } from "./api";
import type { CreatePendenciaPayload, Pendencia } from "../types/pendencia";

export async function createPendenciaRequest(payload: CreatePendenciaPayload) {
    const response = await api.post<Pendencia>("/api/pendencias", payload);
    return response.data;
}
