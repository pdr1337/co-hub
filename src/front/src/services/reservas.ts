import { api } from "./api";
import type {
  ConfirmarReservaRequest,
  DisponibilidadeReservaRequest,
  DisponibilidadeReservaResponse,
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

