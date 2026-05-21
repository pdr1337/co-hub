import { useMemo, useState } from "react";
import { Card, Button } from "../../../components";
import mockData from "../data/mockAvailability.json";
import {
    format,
    addMonths,
    subMonths,
    startOfMonth,
    endOfMonth,
    startOfWeek,
    endOfWeek,
    isSameMonth,
    isSameDay,
    addDays
} from "date-fns";
import { enUS } from "date-fns/locale";
import { ChevronLeft, ChevronRight, ImageOff, MapPin } from "lucide-react";
import SelectResourcesModal from "./SelectResourcesModal";
import { resolveRoomMediaUrl } from "../../../services/rooms";
import type { Room } from "../../../types/room";

interface ViewRoomProps {
    room: Room;
}

export default function ViewRoom({ room }: ViewRoomProps) {
    const [currentDate, setCurrentDate] = useState(new Date(2025, 8)); 
    const [selectedDates, setSelectedDates] = useState<Date[]>([]);
    const [isCalendarVisible, setIsCalendarVisible] = useState(true);
    const [isUnavailableModalOpen, setIsUnavailableModalOpen] = useState(false);
    const [isResourceModalOpen, setIsResourceModalOpen] = useState(false);
    const [hasImageError, setHasImageError] = useState(false);

    const endereco = `${room.ruaComplemento} - ${room.bairro}, ${room.cidade}`;
    const roomPrice = useMemo(
        () => room.valorHora.toLocaleString("pt-BR", { style: "currency", currency: "BRL" }),
        [room.valorHora]
    );
    const imageUrl = hasImageError ? "" : resolveRoomMediaUrl(room.imagemSalaUrl);
    const mapEmbedUrl = useMemo(() => {
        if (!room.mapaUrl) {
            return null;
        }

        if (room.mapaUrl.includes("output=embed") || room.mapaUrl.includes("/maps/embed")) {
            return room.mapaUrl;
        }

        try {
            const parsed = new URL(room.mapaUrl);
            const isGoogleMaps = parsed.hostname.includes("google.com") || parsed.hostname.includes("maps.google.com");
            if (!isGoogleMaps) {
                return null;
            }

            const query = parsed.searchParams.get("q");
            if (query) {
                return `https://maps.google.com/maps?q=${encodeURIComponent(query)}&output=embed`;
            }
        } catch {
            return null;
        }

        return null;
    }, [room.mapaUrl]);
    const modalResources = useMemo(() => room.recursos.map((resource) => ({
        id: resource.id,
        nome: resource.nome,
        valor: resource.valor.toLocaleString("pt-BR", { style: "currency", currency: "BRL" }),
        unidade: `${resource.quantidade} disponivel${resource.quantidade > 1 ? "is" : ""}`
    })), [room.recursos]);

    const isDateAvailable = (date: Date) => {
        return mockData.availableDays.includes(date.getDate());
    };

    const nextMonth = () => setCurrentDate(addMonths(currentDate, 1));
    const prevMonth = () => setCurrentDate(subMonths(currentDate, 1));

    const onDateClick = (day: Date) => {
        if (!isDateAvailable(day)) {
            setIsUnavailableModalOpen(true);
            return;
        }

        const isSelected = selectedDates.some(selectedDay => isSameDay(selectedDay, day));
        if (isSelected) {
            setSelectedDates(selectedDates.filter(selectedDay => !isSameDay(selectedDay, day)));
        } else {
            setSelectedDates([...selectedDates, day]);
            if (room.recursos.length > 0) {
                setIsResourceModalOpen(true);
            }
        }
    };

    const renderHeader = () => {
        return (
            <div className="flex justify-between items-center mb-4">
                <button onClick={prevMonth} className="p-1 hover:bg-gray-100 rounded-full">
                    <ChevronLeft className="w-5 h-5 text-gray-600" />
                </button>
                <div className="flex gap-2">
                    <select
                        className="bg-white border border-gray-300 rounded px-2 py-1 text-sm font-medium focus:outline-none"
                        value={currentDate.getMonth()}
                        onChange={(e) => {
                            const newDate = new Date(currentDate);
                            newDate.setMonth(parseInt(e.target.value));
                            setCurrentDate(newDate);
                        }}
                    >
                        {Array.from({ length: 12 }).map((_, i) => (
                            <option key={i} value={i}>
                                {format(new Date(2025, i), 'MMM', { locale: enUS })}
                            </option>
                        ))}
                    </select>
                    <select
                        className="bg-white border border-gray-300 rounded px-2 py-1 text-sm font-medium focus:outline-none"
                        value={currentDate.getFullYear()}
                        onChange={(e) => {
                            const newDate = new Date(currentDate);
                            newDate.setFullYear(parseInt(e.target.value));
                            setCurrentDate(newDate);
                        }}
                    >
                        <option value={2024}>2024</option>
                        <option value={2025}>2025</option>
                        <option value={2026}>2026</option>
                    </select>
                </div>
                <button onClick={nextMonth} className="p-1 hover:bg-gray-100 rounded-full">
                    <ChevronRight className="w-5 h-5 text-gray-600" />
                </button>
            </div>
        );
    };

    const renderDaysOfWeek = () => {
        const days = [];
        const startDate = startOfWeek(currentDate);
        for (let i = 0; i < 7; i++) {
            days.push(
                <div key={i} className="text-center text-xs font-medium text-gray-400 py-2">
                    {format(addDays(startDate, i), 'iiiiii', { locale: enUS })}
                </div>
            );
        }
        return <div className="grid grid-cols-7 mb-2">{days}</div>;
    };

    const renderCells = () => {
        const monthStart = startOfMonth(currentDate);
        const monthEnd = endOfMonth(monthStart);
        const startDate = startOfWeek(monthStart);
        const endDate = endOfWeek(monthEnd);

        const rows = [];
        let days = [];
        let day = startDate;
        let formattedDate = "";

        while (day <= endDate) {
            for (let i = 0; i < 7; i++) {
                formattedDate = format(day, "d");
                const cloneDay = day;
                const isSelected = selectedDates.some(selectedDay => isSameDay(selectedDay, cloneDay));
                const inSameMonth = isSameMonth(cloneDay, monthStart);
                const isAvailable = isDateAvailable(cloneDay) && inSameMonth;

                days.push(
                    <div
                        key={cloneDay.toISOString()}
                        className={`flex justify-center items-center p-1`}
                    >
                        <button
                            onClick={() => onDateClick(cloneDay)}
                            className={`w-8 h-8 flex items-center justify-center rounded-md text-sm transition-colors
                                ${!inSameMonth
                                    ? "text-gray-300 cursor-not-allowed"
                                    : isAvailable
                                        ? "text-green-700 font-semibold bg-green-50 hover:bg-green-100 border border-green-200"
                                        : "text-gray-400 bg-gray-50"}
                                ${isSelected && inSameMonth ? "bg-gray-800 text-white hover:bg-gray-900 border-none" : ""}
                            `}
                            disabled={!inSameMonth}
                        >
                            {formattedDate}
                        </button>
                    </div>
                );
                day = addDays(day, 1);
            }
            rows.push(
                <div key={day.toISOString()} className="grid grid-cols-7">
                    {days}
                </div>
            );
            days = [];
        }
        return <div>{rows}</div>;
    };

    return (
        <div className="max-w-5xl mx-auto p-4 sm:p-8 bg-gray-50 min-h-screen flex items-center justify-center">
            <div className="bg-white rounded-[2.5rem] p-8 sm:p-14 shadow-2xl border border-gray-100 flex flex-col items-center w-full">
                <div className="text-center mb-10 w-full">
                    <h1 className="text-4xl sm:text-5xl font-extrabold text-gray-900 tracking-tight mb-5 drop-shadow-sm">
                        {room.nome}
                    </h1>
                    <div className="flex flex-col sm:flex-row items-center justify-center gap-4 text-gray-600 text-lg font-medium">
                        <div className="flex items-center gap-2 bg-gray-50 px-4 py-2 rounded-full border border-gray-100">
                            <MapPin className="w-5 h-5 text-gray-400" />
                            <span>{endereco}</span>
                        </div>
                        <div className="flex items-center gap-2 px-5 py-2 bg-green-50 rounded-full text-green-700 shadow-sm border border-green-100">
                            <span className="text-2xl font-bold">{roomPrice}</span>
                            <span className="text-sm font-semibold opacity-80">/ hora</span>
                        </div>
                    </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-6 mb-12 w-full max-w-4xl">
                    <div className="w-full aspect-[4/3] rounded-3xl overflow-hidden bg-gray-200 relative shadow-md hover:shadow-xl transition-shadow duration-300 border border-gray-100">
                        {mapEmbedUrl ? (
                            <iframe 
                                src={mapEmbedUrl}
                                className="absolute top-0 left-0 w-full h-full border-0 grayscale opacity-90 mix-blend-multiply" 
                                allowFullScreen 
                                loading="lazy"
                                title={`Mapa para ${endereco}`}
                            ></iframe>
                        ) : room.mapaUrl ? (
                            <div className="flex h-full flex-col items-center justify-center gap-4 px-8 text-center text-[#5C5148]">
                                <p className="text-base font-semibold">Mapa disponivel via link externo.</p>
                                <a
                                    href={room.mapaUrl}
                                    target="_blank"
                                    rel="noreferrer"
                                    className="rounded-full bg-[#D38E6B] px-5 py-3 text-sm font-semibold text-white"
                                >
                                    Abrir mapa
                                </a>
                            </div>
                        ) : (
                            <div className="flex h-full items-center justify-center px-8 text-center text-[#5C5148]">
                                Mapa nao informado para esta sala.
                            </div>
                        )}
                    </div>
                    <div className="w-full aspect-[4/3] rounded-3xl overflow-hidden shadow-md hover:shadow-xl transition-shadow duration-300 border border-gray-100 relative group">
                        {imageUrl ? (
                            <>
                                <img
                                    src={imageUrl}
                                    alt={`Imagem da ${room.nome}`}
                                    className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700 ease-in-out"
                                    onError={() => setHasImageError(true)}
                                />
                                <div className="absolute inset-0 bg-black/opacity-0 group-hover:bg-black/10 transition-colors duration-500"></div>
                            </>
                        ) : (
                            <div className="flex h-full flex-col items-center justify-center gap-3 bg-[#F5F2EA] text-[#8D847B]">
                                <ImageOff className="h-10 w-10" />
                                <span className="text-sm font-medium">Imagem da sala indisponivel.</span>
                            </div>
                        )}
                    </div>
                </div>

                <div className="mb-12 grid w-full max-w-4xl grid-cols-1 gap-6 rounded-[2rem] border border-[#EAE5D9] bg-[#FCFBF8] p-6 shadow-sm">
                    <div className="flex items-center justify-between gap-4">
                        <div>
                            <h2 className="text-2xl font-bold text-[#333333]">Recursos disponiveis</h2>
                            <p className="text-sm text-[#6F6257]">Lista exibida pela API. Selecao continua apenas visual nesta entrega.</p>
                        </div>
                        <div className="rounded-full bg-[#F1E5DD] px-4 py-2 text-sm font-semibold text-[#8F5E45]">
                            {room.recursos.length} item(ns)
                        </div>
                    </div>

                    {room.recursos.length > 0 ? (
                        <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
                            {room.recursos.map((resource) => (
                                <div key={resource.id} className="rounded-[1.5rem] border border-[#EAE5D9] bg-white p-5">
                                    <div className="flex items-start justify-between gap-3">
                                        <div>
                                            <h3 className="text-lg font-bold text-[#333333]">{resource.nome}</h3>
                                            <p className="text-sm text-[#6F6257]">{resource.quantidade} disponivel(is)</p>
                                        </div>
                                        <span className="rounded-full bg-[#F4EEE4] px-3 py-1 text-sm font-semibold text-[#8F5E45]">
                                            {resource.valor.toLocaleString("pt-BR", { style: "currency", currency: "BRL" })}
                                        </span>
                                    </div>
                                </div>
                            ))}
                        </div>
                    ) : (
                        <div className="rounded-[1.5rem] border border-dashed border-[#EAE5D9] bg-white px-6 py-8 text-center text-[#6F6257]">
                            Nenhum recurso adicional cadastrado para esta sala.
                        </div>
                    )}
                </div>

                <div className="flex flex-col sm:flex-row items-center justify-between gap-8 w-full max-w-4xl bg-[#eff1f1] p-8 sm:p-10 rounded-[2rem] border border-gray-200 shadow-inner">
                    <div className="flex flex-col items-center sm:items-start text-center sm:text-left max-w-xs">
                        <h3 className="text-2xl sm:text-3xl font-extrabold text-gray-800 mb-3 tracking-tight">Pronto para reservar?</h3>
                        <p className="text-gray-500 mb-8 font-medium leading-relaxed">Existem datas excelentes disponíveis. Selecione o dia ideal para usar o espaço.</p>
                        <button
                            onClick={() => setIsCalendarVisible(true)}
                            className="bg-[#CF8E6F] hover:bg-[#b87c5f] text-white px-10 py-3.5 rounded-full font-bold text-lg transition-all shadow-md hover:shadow-lg hover:-translate-y-1 duration-300 ease-out"
                        >
                            Agendar Agora
                        </button>
                    </div>

                    <div className={`transition-all duration-700 ease-in-out transform w-full max-w-[340px] flex justify-center ${isCalendarVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8 hidden'}`}>
                        {isCalendarVisible && (
                            <div className="bg-white p-7 rounded-[1.5rem] shadow-2xl border border-gray-100 w-full transform transition-all">
                                {renderHeader()}
                                {renderDaysOfWeek()}
                                {renderCells()}
                            </div>
                        )}
                    </div>
                </div>
            </div>
            {isUnavailableModalOpen && (
                <div className="fixed inset-0 bg-black/40 flex justify-center items-center z-50 px-4">
                    <Card className="flex flex-col gap-6 p-10 w-full max-w-[500px]" bgColor="bg-[#EAEAEA]" shadow="shadow-2xl">
                        <h2 className="text-[26px] font-bold text-center text-black">Atenção</h2>
                        <p className="text-black text-center mt-2 px-2 text-[15px]">
                            Este dia encontra-se indisponível para agendamento. Por favor, selecione uma data disponível.
                        </p>
                        <div className="flex justify-center mt-4">
                            <Button text="Voltar" width="w-[150px]" className="text-base py-2 shadow-sm" bgColor="bg-[#D38E6B]" onClick={() => setIsUnavailableModalOpen(false)} />
                        </div>
                    </Card>
                </div>
            )}

            <SelectResourcesModal
                isOpen={isResourceModalOpen}
                onClose={() => setIsResourceModalOpen(false)}
                resources={modalResources}
                roomName={room.nome}
                roomPrice={roomPrice}
                onConfirm={(selected) => {
                    console.log("Recursos selecionados para a reserva:", selected);
                    setIsResourceModalOpen(false);
                }}
            />
        </div>
    );
}
