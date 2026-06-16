import { useEffect, useMemo, useState } from "react";
import { useNavigate } from "react-router-dom";
import { Search, Menu, Image as ImageIcon } from "lucide-react";
import { Card } from "../../../components";

<<<<<<< HEAD
const mockRooms = [
    { id: 1, name: "Sala Compartilhada", price: "R$40,00/HR" },
    { id: 2, name: "Sala de Reunião", price: "R$70,00/HR" },
    { id: 3, name: "Sala Individual", price: "R$60,00/HR" },
];
=======
const formatPrice = (value: number) => `R$ ${value.toFixed(2).replace(".", ",")} por hora`;
>>>>>>> 6254ae509cc88539b577f6facbfa3defd580ad62

const RoomSelectionView = () => {
    const navigate = useNavigate();
    const [searchTerm, setSearchTerm] = useState("");

    const filteredRooms = mockRooms.filter(r => r.name.toLowerCase().includes(searchTerm.toLowerCase()));

    return (
        <div className="w-full flex justify-center items-center">
            <Card className="flex flex-col gap-10 p-8 md:p-12 w-full max-w-5xl shadow-md rounded-[20px] bg-[#FCFBF8] min-h-[650px]">
                <div className="flex flex-col gap-3 text-center">
                    <p className="text-[0.72rem] font-semibold uppercase tracking-[0.28em] text-[var(--accent-deep)]">
                        Salas disponíveis
                    </p>
                    <h1 className="font-[var(--font-display)] text-3xl leading-none text-[var(--ink-strong)] md:text-4xl">
                        Escolha uma sala para reservar
                    </h1>
                    <p className="mx-auto max-w-2xl text-sm leading-7 text-[var(--muted)] md:text-base">
                        Veja as salas abertas para uso, filtre pelo que precisa e avance para escolher dia, horário e itens da reserva.
                    </p>
                </div>

                <div className="flex justify-center w-full mt-2">
                    <div className="relative w-full max-w-2xl flex items-center bg-[#EDE8F5] rounded-[30px] py-3.5 px-6 shadow-sm">
                        <Menu className="text-[#333] mr-4" size={24} />
                        <input
                            type="text"
                            placeholder="Procure por nome, tipo ou cidade"
                            className="bg-transparent w-full text-black focus:outline-none placeholder-gray-600 font-medium text-[15px]"
                            value={searchTerm}
                            onChange={(e) => setSearchTerm(e.target.value)}
                        />
                        <Search className="text-[#333] ml-4" size={24} />
                    </div>
                </div>

                {errorMessage && (
                    <div className="rounded-[1.2rem] border border-[#d08a7a] bg-[#fff0eb] px-4 py-3 text-sm text-[#8f452f]">
                        {errorMessage}
                    </div>
                )}

                <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-6 md:gap-8 mt-4 px-2">
                    {isLoading && (
                        <div className="col-span-1 sm:col-span-2 md:col-span-3 text-center py-10 text-gray-500">
                            Carregando salas...
                        </div>
                    )}

                    {!isLoading && filteredRooms.map((room) => (
                        <div
                            key={room.id}
                            className="flex flex-col cursor-pointer transition-transform hover:-translate-y-1 hover:shadow-md border border-gray-200 rounded-lg bg-white overflow-hidden shadow-sm"
                            onClick={() => navigate(`/room/${room.id}`)}
                        >
                            <div className="p-3 bg-white pb-0">
                                <div className="w-full aspect-square bg-[#E0E0E0] flex justify-center items-center rounded-sm">
                                    {room.imagemSalaUrl ? (
                                        <img
                                            src={resolveRoomMediaUrl(room.imagemSalaUrl)}
                                            alt={room.nome}
                                            className="h-full w-full rounded-sm object-cover"
                                        />
                                    ) : (
                                        <ImageIcon size={60} className="text-[#C0C0C0] opacity-70" strokeWidth={1.5} />
                                    )}
                                </div>
                            </div>
                            <div className="flex flex-col p-4 bg-white gap-2 mt-1">
<<<<<<< HEAD
                                <h3 className="text-black text-[15px]">{room.name}</h3>
                                <p className="text-black font-bold text-[15px]">{room.price}</p>
=======
                                <h3 className="text-black text-[15px]">{room.nome}</h3>
                                <p className="text-[#6A5A4B] text-[13px]">{room.tipo} • {room.cidade}</p>
                                <p className="text-black font-bold text-[15px]">{formatPrice(room.valorHora)}</p>
                                <p className="text-[12px] text-[#6A5A4B]">
                                    {room.capacidade} pessoas • {room.recursos.length} item(ns) disponíveis
                                </p>
>>>>>>> 6254ae509cc88539b577f6facbfa3defd580ad62
                            </div>
                        </div>
                    ))}

                    {!isLoading && filteredRooms.length === 0 && (
                        <div className="col-span-1 sm:col-span-2 md:col-span-3 text-center py-10 text-gray-500">
                            Nenhuma sala encontrada com esse filtro.
                        </div>
                    )}
                </div>
            </Card>
        </div>
    );
};

export default RoomSelectionView;
