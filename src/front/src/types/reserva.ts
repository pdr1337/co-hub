export interface DisponibilidadeReservaRequest {
  salaId: string;
  inicioAt: string;
  fimAt: string;
}

export interface DisponibilidadeReservaResponse {
  salaId: string;
  salaNome: string;
  inicioAt: string;
  fimAt: string;
  disponivel: boolean;
}

export interface ConfirmarReservaRequest {
  clienteId: string;
  salaId: string;
  inicioAt: string;
  fimAt: string;
}

export interface ReservaResponse {
  id: string;
  clienteId: string;
  clienteNome: string;
  salaId: string;
  salaNome: string;
  inicioAt: string;
  fimAt: string;
  status: "CONFIRMADA" | "CANCELADA";
}

