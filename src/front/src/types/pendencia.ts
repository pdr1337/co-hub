export interface Pendencia {
  id: string;
  reservaId: number | null;
  cliente: string;
  descricao: string;
  servicosContratados: string | null;
  valorAdicional: number | null;
}

export interface CreatePendenciaPayload {
  cliente: string;
  descricao: string;
  servicosContratados: string | null;
  valorAdicional: number | null;
  reservaId: number | null;
}
