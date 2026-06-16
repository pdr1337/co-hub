import { api } from "./api";
import type { CreatePagamentoPayload, Pagamento } from "../types/pagamento";

export async function createPagamentoRequest(payload: CreatePagamentoPayload) {
    const response = await api.post<Pagamento>("/api/pagamentos", payload);
    return response.data;
}
