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

export function resolveRoomMediaUrl(url: string | null | undefined, roomId: string | number) {
    const idStr = String(roomId);
    const hash = idStr.split('').reduce((acc, char) => acc + char.charCodeAt(0), 0);
    // Use the 3 local images we generated
    const imageNumber = (hash % 3) + 1;
    const fallbackUrl = `/images/coworking${imageNumber}.png`;

    if (!url || url.includes("dummy.jpg")) {
        return fallbackUrl;
    }

    if (/^https?:\/\//i.test(url)) {
        return url;
    }

    const normalized = url.startsWith("/") ? url : `/${url}`;
    return new URL(normalized, api.defaults.baseURL).toString();
}
