import { useEffect, useMemo, useState } from "react";
import { useNavigate } from "react-router-dom";
import { Search, Menu, Image as ImageIcon } from "lucide-react";
import { getApiErrorMessage } from "../../../services/auth";
import { listRoomsRequest, resolveRoomMediaUrl } from "../../../services/rooms";
import type { Room } from "../../../types/room";

const formatPrice = (value: number) => `R$ ${value.toFixed(2).replace(".", ",")} por hora`;

const RoomSelectionView = () => {
    const navigate = useNavigate();
    const [searchTerm, setSearchTerm] = useState("");
    const [filterBairro, setFilterBairro] = useState("");
    const [filterMaxPrice, setFilterMaxPrice] = useState<number | "">("");
    const [rooms, setRooms] = useState<Room[]>([]);
    const [isLoading, setIsLoading] = useState(true);
    const [errorMessage, setErrorMessage] = useState("");

    const bairros = useMemo(() => {
        const list = rooms.map(r => r.bairro);
        return [...new Set(list)].filter(Boolean).sort();
    }, [rooms]);

    const globalMaxPrice = useMemo(() => {
        if (rooms.length === 0) return 500;
        return Math.ceil(Math.max(...rooms.map(r => r.valorHora)));
    }, [rooms]);

    useEffect(() => {
        const loadRooms = async () => {
            try {
                const response = await listRoomsRequest();
                setRooms(response);
            } catch (error) {
                setErrorMessage(getApiErrorMessage(error, "Nao foi possivel carregar as salas."));
            } finally {
                setIsLoading(false);
            }
        };

        void loadRooms();
    }, []);

    const filteredRooms = useMemo(() => {
        const search = searchTerm.trim().toLowerCase();
        
        return rooms.filter((room) => {
            const matchesSearch = !search ||
                room.nome.toLowerCase().includes(search) ||
                room.tipo.toLowerCase().includes(search) ||
                room.cidade.toLowerCase().includes(search);
            
            const matchesBairro = !filterBairro || room.bairro === filterBairro;
            const matchesPrice = filterMaxPrice === "" || room.valorHora <= filterMaxPrice;
            
            return matchesSearch && matchesBairro && matchesPrice;
        });
    }, [rooms, searchTerm, filterBairro, filterMaxPrice]);

    return (
        <div className="w-full flex flex-col gap-6 md:gap-8 pb-10 min-h-[650px]">
            <div className="flex flex-col gap-3 text-center mt-10 md:mt-16">
                    <p className="text-[0.72rem] font-semibold uppercase tracking-[0.38em] text-[var(--accent-deep)]">
                        Salas disponíveis
                    </p>
                    <h1 className="font-[var(--font-display)] text-3xl leading-tight text-[var(--ink-strong)] md:text-4xl lg:text-5xl">
                        Escolha uma sala para reservar
                    </h1>
                    <p className="mx-auto max-w-2xl text-sm leading-relaxed text-[var(--muted)] md:text-base">
                        Veja as salas abertas para uso, filtre pelo que precisa e avance para escolher dia, horário e itens da reserva.
                    </p>
                </div>

                <div className="flex justify-center w-full mt-2">
                    <div className="relative w-full max-w-2xl flex items-center bg-[rgba(247,241,232,0.68)] border border-[var(--line)] rounded-[30px] py-3 px-6 shadow-[inset_0_2px_10px_rgba(64,42,23,0.02)]">
                        <Menu className="text-[var(--accent-deep)] mr-4" size={24} />
                        <input
                            type="text"
                            placeholder="Procure por nome, tipo ou cidade"
                            className="bg-transparent w-full text-[var(--ink-strong)] focus:outline-none placeholder:text-[var(--muted)] font-medium text-[15px] md:text-[16px]"
                            value={searchTerm}
                            onChange={(e) => setSearchTerm(e.target.value)}
                        />
                        <Search className="text-[var(--accent-deep)] ml-4" size={24} />
                    </div>
                </div>

                {/* Filtros Extras */}
                <div className="flex flex-col sm:flex-row justify-center w-full max-w-2xl mx-auto gap-4 -mt-2">
                    {/* Bairro Filter */}
                    <div className="flex-1 bg-[rgba(247,241,232,0.4)] border border-[var(--line)] rounded-2xl px-5 py-2.5 flex flex-col justify-center">
                        <label className="text-[10px] uppercase tracking-[0.2em] text-[var(--muted)] font-bold mb-1">Localidade (Bairro)</label>
                        <select 
                            className="bg-transparent text-[var(--ink-strong)] focus:outline-none font-medium text-sm w-full cursor-pointer"
                            value={filterBairro}
                            onChange={(e) => setFilterBairro(e.target.value)}
                        >
                            <option value="">Todos os bairros</option>
                            {bairros.map(b => (
                                <option key={b} value={b}>{b}</option>
                            ))}
                        </select>
                    </div>

                    {/* Preço Filter */}
                    <div className="flex-1 bg-[rgba(247,241,232,0.4)] border border-[var(--line)] rounded-2xl px-5 py-2.5 flex flex-col justify-center">
                        <div className="flex justify-between items-center mb-1">
                            <label className="text-[10px] uppercase tracking-[0.2em] text-[var(--muted)] font-bold">Preço Máximo</label>
                            <span className="text-[11px] font-bold text-[var(--accent-deep)]">
                                {filterMaxPrice === "" ? "Qualquer valor" : `Até R$ ${Number(filterMaxPrice).toFixed(2)}`}
                            </span>
                        </div>
                        <input 
                            type="range"
                            min="0"
                            max={globalMaxPrice}
                            step="5"
                            className="w-full accent-[var(--accent-deep)] cursor-pointer"
                            value={filterMaxPrice === "" ? globalMaxPrice : filterMaxPrice}
                            onChange={(e) => setFilterMaxPrice(Number(e.target.value))}
                        />
                    </div>
                </div>

                {errorMessage && (
                    <div className="rounded-[1.6rem] border border-[#d08a7a] bg-[#fff0eb] px-6 py-4 text-base text-[#8f452f]">
                        {errorMessage}
                    </div>
                )}

                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-2 xl:grid-cols-3 gap-8 md:gap-10 mt-6 px-2">
                    {isLoading && (
                        <div className="col-span-1 sm:col-span-2 lg:col-span-2 xl:col-span-3 text-center py-10 text-[var(--muted)] text-lg">
                            Carregando salas...
                        </div>
                    )}

                    {!isLoading && filteredRooms.map((room) => (
                        <div
                            key={room.id}
                            className="flex flex-col cursor-pointer transition-all hover:-translate-y-2 border border-[var(--line)] rounded-[1.6rem] bg-white/82 overflow-hidden shadow-[0_10px_28px_rgba(64,42,23,0.04)] hover:shadow-[0_16px_44px_rgba(64,42,23,0.12)] hover:border-[var(--line-strong)]"
                            onClick={() => navigate(`/room/${room.id}`)}
                        >
                            <div className="p-4 pb-0">
                                <div className="w-full aspect-[4/3] bg-[rgba(211,142,107,0.1)] flex justify-center items-center rounded-[1.2rem] overflow-hidden">
                                        <img
                                            src={resolveRoomMediaUrl(room.imagemSalaUrl, room.id)}
                                            alt={room.nome}
                                            className="h-full w-full object-cover transition-transform duration-700 hover:scale-105"
                                            onError={(e) => {
                                                e.currentTarget.src = resolveRoomMediaUrl(null, room.id);
                                                e.currentTarget.onerror = null;
                                            }}
                                        />
                                </div>
                            </div>
                            <div className="flex flex-col p-6 gap-3 mt-1">
                                <div>
                                    <h3 className="text-[var(--ink-strong)] font-[var(--font-display)] text-[22px] leading-tight mb-1">{room.nome}</h3>
                                    <p className="text-[var(--muted)] text-[14px]">{room.tipo} • {room.cidade}</p>
                                </div>
                                <p className="text-[var(--ink-strong)] font-semibold text-[18px]">{formatPrice(room.valorHora)}</p>
                                <div className="mt-1 pt-4 border-t border-[var(--line)]">
                                    <p className="text-[11px] font-bold text-[var(--accent-deep)] uppercase tracking-widest">
                                        {room.capacidade} pessoas • {room.recursos.length} item(ns)
                                    </p>
                                </div>
                            </div>
                        </div>
                    ))}

                    {!isLoading && filteredRooms.length === 0 && (
                        <div className="col-span-1 sm:col-span-2 lg:col-span-2 xl:col-span-3 text-center py-10 text-[var(--muted)] text-lg">
                            Nenhuma sala encontrada com esse filtro.
                        </div>
                    )}
            </div>
        </div>
    );
};

export default RoomSelectionView;
