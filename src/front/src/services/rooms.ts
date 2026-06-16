import { api } from "./api";
import type { CreateRoomPayload, Room, UpdateRoomPayload } from "../types/room";

export async function listRoomsRequest() {
    const response = await api.get<Room[]>("/api/rooms");
    return response.data;
}

export async function getRoomByIdRequest(id: string) {
    const response = await api.get<Room>(`/api/rooms/${id}`);
    return response.data;
}

export async function createRoomRequest(payload: CreateRoomPayload) {
    const formData = new FormData();
    const { imagemSala, ...roomPayload } = payload;

    formData.append(
        "payload",
        new Blob([JSON.stringify(roomPayload)], { type: "application/json" })
    );
    formData.append("imagemSala", imagemSala);

    const response = await api.post<Room>("/api/rooms", formData);
    return response.data;
}

export async function deleteRoomRequest(id: string) {
    const response = await api.delete<{ message: string }>(`/api/rooms/${id}`);
    return response.data;
}

export async function updateRoomRequest(id: string, payload: UpdateRoomPayload) {
    const formData = new FormData();
    const { imagemSala, ...roomPayload } = payload;

    formData.append(
        "payload",
        new Blob([JSON.stringify(roomPayload)], { type: "application/json" })
    );
    
    if (imagemSala) {
        formData.append("imagemSala", imagemSala);
    }

    const response = await api.put<Room>(`/api/rooms/${id}`, formData);
    return response.data;
}

export function resolveRoomMediaUrl(url?: string | null) {
    if (!url) {
        return "";
    }

    if (/^https?:\/\//i.test(url)) {
        return url;
    }

    const normalized = url.startsWith("/") ? url : `/${url}`;
    return new URL(normalized, api.defaults.baseURL).toString();
}
