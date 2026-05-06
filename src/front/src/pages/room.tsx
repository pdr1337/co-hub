import { useEffect, useState } from "react";
import { useParams } from "react-router-dom";
import ViewRoom from "../features/agendamentoDeSalas/components/viewRoom";
import { listRoomsRequest } from "../services/rooms";
import type { Room as RoomData } from "../types/room";

export default function Room() {
    const { id } = useParams<{ id: string }>();
    const [room, setRoom] = useState<RoomData | null>(null);
    const [isLoading, setIsLoading] = useState(true);

    useEffect(() => {
        const loadRoom = async () => {
            try {
                const rooms = await listRoomsRequest();
                const foundRoom = rooms.find((item) => item.id === id) ?? null;
                setRoom(foundRoom);
            } finally {
                setIsLoading(false);
            }
        };

        void loadRoom();
    }, [id]);

    if (isLoading) {
        return (
            <div className="flex flex-col items-center justify-center min-h-screen bg-gray-50">
                <h2 className="text-3xl font-bold text-gray-800 mb-4">Carregando sala</h2>
                <p className="text-gray-500">Aguarde enquanto buscamos os dados.</p>
            </div>
        );
    }

    if (!room) {
        return (
            <div className="flex flex-col items-center justify-center min-h-screen bg-gray-50">
                <h2 className="text-3xl font-bold text-gray-800 mb-4">Sala nao encontrada</h2>
                <p className="text-gray-500">A sala que voce buscou nao existe ou foi removida.</p>
            </div>
        );
    }

    const roomViewData = {
        nome: room.nome,
        endereco: `${room.rua} - ${room.bairro}, ${room.cidade}`,
        valor: `R$ ${room.valorHora.toFixed(2).replace(".", ",")}`
    };

    return (
        <div className="w-full">
            <ViewRoom room={roomViewData} />
        </div>
    );
}
