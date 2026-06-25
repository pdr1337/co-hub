export interface Pagamento {
  id: string;
  mercadoPagoPaymentId: string | null;
  reservaId: string | null;
  metodo: string;
  valor: number;
  status: string;
  statusDetail: string | null;
  paymentMethodId: string | null;
  paymentTypeId: string | null;
  pixQrCode: string | null;
  pixQrCodeBase64: string | null;
}

export interface CreatePagamentoPayload {
  metodo: string;
  valor: number;
  reservaId: string | null;
}

export interface CheckoutBrickPagamentoPayload {
  token?: string | null;
  paymentMethodId: string;
  issuerId?: string | null;
  installments?: number | null;
  transactionAmount: number;
  description: string;
  reservaId: string | null;
  payer: {
    email: string;
    firstName?: string | null;
    lastName?: string | null;
    address?: {
      zipCode?: string | null;
      federalUnit?: string | null;
      city?: string | null;
      neighborhood?: string | null;
      streetName?: string | null;
      streetNumber?: string | null;
    } | null;
    identification: {
      type: string;
      number: string;
    };
  };
}
