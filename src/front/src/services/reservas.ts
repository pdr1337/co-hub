import { api } from "./api";
import type {
  ConfirmarReservaRequest,
  DisponibilidadeReservaRequest,
  DisponibilidadeReservaResponse,
  MinhasReservasResponse,
  ReservaResponse,
} from "../types/reserva";

export async function checkRoomAvailabilityRequest(payload: DisponibilidadeReservaRequest) {
  const response = await api.post<DisponibilidadeReservaResponse>("/api/reservas/disponibilidade", payload);
  return response.data;
}

export async function confirmRoomReservationRequest(payload: ConfirmarReservaRequest) {
  const response = await api.post<ReservaResponse>("/api/reservas", payload);
  return response.data;
}

export async function listMyReservationsRequest() {
  const response = await api.get<MinhasReservasResponse[]>("/api/reservas/minhas");
  return response.data;
}

export async function cancelReservationRequest(reservaId: string) {
  const response = await api.put(`/api/reservas/${reservaId}/cancelar`);
  return response.data;
}

export async function listServicosPrestadosRequest() {
  const response = await api.get<MinhasReservasResponse[]>("/api/reservas/prestados");
  return response.data;
}
