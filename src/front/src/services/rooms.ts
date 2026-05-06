import { api } from "./api";
import type { Room } from "../types/room";

export async function listRoomsRequest() {
    const response = await api.get<Room[]>("/api/rooms");
    return response.data;
}

export async function deleteRoomRequest(id: string) {
    const response = await api.delete<{ message: string }>(`/api/rooms/${id}`);
    return response.data;
}
