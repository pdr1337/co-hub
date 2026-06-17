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
  recursoIds?: string[];
}

export interface ReservaResource {
  recursoId: string;
  nome: string;
  quantidade: number;
  valor: number;
}

export interface PendenciaResponse {
  id: string;
  reservaId?: string;
  cliente: string;
  descricao: string;
  servicosContratados?: string;
  valorAdicional?: number;
}

export interface ReservaResponse {
  id: string;
  clienteId: string;
  clienteNome: string;
  salaId: string;
  salaNome: string;
  rua: string;
  bairro: string;
  cidade: string;
  valorHora: number;
  inicioAt: string;
  fimAt: string;
  status: "CONFIRMADA" | "CANCELADA" | "ENCERRADA";
  recursosSelecionados: ReservaResource[];
  pendencias?: PendenciaResponse[];
}

export type MinhasReservasResponse = ReservaResponse;
