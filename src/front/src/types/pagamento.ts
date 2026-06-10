export interface Pagamento {
  id: string;
  reservaId: number | null;
  metodo: string;
  valor: number;
  status: string;
}

export interface CreatePagamentoPayload {
  metodo: string;
  valor: number;
  reservaId: number | null;
}
