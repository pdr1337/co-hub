import { api } from "./api";

export interface PendenciaRequest {
  cliente: string;
  descricao: string;
  servicosContratados?: string;
  valorAdicional?: number;
  reservaId?: string;
}

export interface PendenciaResponse {
  id: string;
  reservaId?: string;
  cliente: string;
  descricao: string;
  servicosContratados?: string;
  valorAdicional?: number;
}

export async function createPendenciaRequest(payload: PendenciaRequest) {
  const response = await api.post<PendenciaResponse>("/api/pendencias", payload);
  return response.data;
}
