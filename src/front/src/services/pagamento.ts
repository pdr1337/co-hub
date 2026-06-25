import { api } from "./api";
import type { CheckoutBrickPagamentoPayload, CreatePagamentoPayload, Pagamento } from "../types/pagamento";

export async function createPagamentoRequest(payload: CreatePagamentoPayload) {
    const response = await api.post<Pagamento>("/api/pagamentos", payload);
    return response.data;
}

export async function createCheckoutBrickPagamentoRequest(payload: CheckoutBrickPagamentoPayload) {
    const response = await api.post<Pagamento>("/api/pagamentos/checkout-bricks", payload);
    return response.data;
}
