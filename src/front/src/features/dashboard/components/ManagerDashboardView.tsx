import { useEffect, useMemo, useState } from "react";
import { BarChart3, PieChart, TrendingDown } from "lucide-react";
import { listServicosPrestadosRequest } from "../../../services/reservas";
import { listRoomsRequest } from "../../../services/rooms";
import { useAuth } from "../../../contexts/AuthContext";
import type { MinhasReservasResponse } from "../../../types/reserva";
import type { Room } from "../../../types/room";

export const ManagerDashboardView = () => {
    const { user } = useAuth();
    const [reservas, setReservas] = useState<MinhasReservasResponse[]>([]);
    const [rooms, setRooms] = useState<Room[]>([]);
    const [isLoading, setIsLoading] = useState(true);
    const [errorMessage, setErrorMessage] = useState("");

    useEffect(() => {
        const loadData = async () => {
            try {
                const [reservasData, roomsData] = await Promise.all([
                    listServicosPrestadosRequest(),
                    listRoomsRequest()
                ]);
                setReservas(reservasData);
                if (user) {
                    setRooms(roomsData.filter(r => r.donoId === user.id));
                }
            } catch (err: any) {
                setErrorMessage(err.response?.data?.message || "Erro ao carregar os dados do gestor.");
            } finally {
                setIsLoading(false);
            }
        };
        loadData();
    }, [user]);

    const metrics = useMemo(() => {
        // 1. Taxa de ocupação de salas
        // Considerando um cenário padrão de 240h disponíveis no período por sala (30 dias * 8h)
        const totalAvailableHours = rooms.length * 240; 
        let totalReservedHours = 0;
        
        reservas.forEach(r => {
            if (r.status === "CANCELADA") return;
            const start = new Date(r.inicioAt).getTime();
            const end = new Date(r.fimAt).getTime();
            const hours = (end - start) / (1000 * 60 * 60);
            totalReservedHours += hours;
        });

        const taxaOcupacao = totalAvailableHours > 0 ? ((totalReservedHours / totalAvailableHours) * 100).toFixed(1) : "0.0";

        // 2. Taxa de Cancelamento de Reservas
        const totalReservas = reservas.length;
        const canceledReservas = reservas.filter(r => r.status === "CANCELADA").length;
        const taxaCancelamento = totalReservas > 0 ? ((canceledReservas / totalReservas) * 100).toFixed(1) : "0.0";

        // 3. Faturamento Médio por Tipo de Sala
        const revenueByType: Record<string, number> = {};
        const countByType: Record<string, number> = {};

        rooms.forEach(room => {
            revenueByType[room.tipo] = 0;
            countByType[room.tipo] = (countByType[room.tipo] || 0) + 1;
        });

        reservas.forEach(r => {
            if (r.status === "CANCELADA") return;
            const room = rooms.find(rm => rm.id === r.salaId);
            if (!room) return;
            
            const hours = (new Date(r.fimAt).getTime() - new Date(r.inicioAt).getTime()) / (1000 * 60 * 60);
            const valorReserva = (hours * r.valorHora) + r.recursosSelecionados.reduce((acc, rec) => acc + (rec.valor * rec.quantidade), 0);
            const valorPendencias = (r.pendencias || []).reduce((acc, p) => acc + (p.valorAdicional || 0), 0);
            
            revenueByType[room.tipo] += (valorReserva + valorPendencias);
        });

        const faturamentoMedioPorTipo = Object.keys(revenueByType).map(tipo => ({
            tipo,
            media: countByType[tipo] > 0 ? (revenueByType[tipo] / countByType[tipo]) : 0
        })).sort((a, b) => b.media - a.media); // Sort by highest revenue

        return {
            taxaOcupacao,
            taxaCancelamento,
            faturamentoMedioPorTipo
        };
    }, [reservas, rooms]);

    if (isLoading) {
        return (
            <div className="flex h-full items-center justify-center">
                <p className="text-[var(--muted)]">Calculando métricas avançadas...</p>
            </div>
        );
    }

    return (
        <div className="w-full flex flex-col gap-8 pb-10 min-h-[650px]">
            <div className="flex flex-col gap-3 text-center mt-10 md:mt-16">
                <p className="text-[0.72rem] font-semibold uppercase tracking-[0.38em] text-[var(--accent-deep)]">
                    Menu do Gestor
                </p>
                <h1 className="font-[var(--font-display)] text-3xl leading-tight text-[var(--ink-strong)] md:text-4xl lg:text-5xl">
                    Índices de Desempenho
                </h1>
                <p className="mx-auto max-w-2xl text-sm leading-relaxed text-[var(--muted)] md:text-base">
                    Métricas de avaliação oficiais: Ocupação de espaços, taxa de desistência e faturamento médio das categorias.
                </p>
            </div>

            {errorMessage && (
                <div className="mx-auto mt-4 w-full max-w-3xl rounded-[1.6rem] border border-[#d08a7a] bg-[#fff0eb] px-6 py-4 text-center text-base text-[#8f452f]">
                    {errorMessage}
                </div>
            )}

            {/* Grid Superior: Ocupação e Cancelamento */}
            <div className="mx-auto mt-6 grid w-full max-w-5xl grid-cols-1 gap-6 sm:grid-cols-2 px-4">
                {/* KPI 1: Taxa de ocupação de salas */}
                <div className="flex flex-col justify-between rounded-[2rem] border border-[var(--line)] bg-[rgba(255,250,242,0.86)] p-8 shadow-[0_8px_30px_rgba(64,42,23,0.04)] transition-all hover:-translate-y-1 hover:shadow-[0_12px_40px_rgba(64,42,23,0.08)]">
                    <div className="mb-4 flex items-center justify-between">
                        <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-[#e3edfc] text-[#345f9e]">
                            <PieChart size={24} />
                        </div>
                        <span className="text-[10px] font-bold uppercase tracking-widest text-[var(--muted)]">Eficiência de Uso</span>
                    </div>
                    <div>
                        <h3 className="font-[var(--font-display)] text-5xl text-[var(--ink-strong)]">
                            {metrics.taxaOcupacao}%
                        </h3>
                        <p className="mt-2 text-sm text-[var(--muted)] font-medium">Taxa de ocupação de salas</p>
                        <p className="mt-1 text-xs text-[var(--muted)] opacity-80">
                            Baseado no total de horas disponíveis no período
                        </p>
                    </div>
                </div>

                {/* KPI 2: Taxa de Cancelamento */}
                <div className="flex flex-col justify-between rounded-[2rem] border border-[var(--line)] bg-[rgba(255,250,242,0.86)] p-8 shadow-[0_8px_30px_rgba(64,42,23,0.04)] transition-all hover:-translate-y-1 hover:shadow-[0_12px_40px_rgba(64,42,23,0.08)]">
                    <div className="mb-4 flex items-center justify-between">
                        <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-[#ffe6e6] text-[#b83f3f]">
                            <TrendingDown size={24} />
                        </div>
                        <span className="text-[10px] font-bold uppercase tracking-widest text-[var(--muted)]">Retenção</span>
                    </div>
                    <div>
                        <h3 className="font-[var(--font-display)] text-5xl text-[var(--ink-strong)]">
                            {metrics.taxaCancelamento}%
                        </h3>
                        <p className="mt-2 text-sm text-[var(--muted)] font-medium">Taxa de Cancelamento de Reservas</p>
                        <p className="mt-1 text-xs text-[var(--muted)] opacity-80">
                            Volume de desistências sobre o total agendado
                        </p>
                    </div>
                </div>
            </div>

            {/* Grid Inferior: Faturamento Médio por Tipo */}
            <div className="mx-auto mt-2 w-full max-w-5xl px-4">
                <div className="flex flex-col rounded-[2rem] border border-[var(--line)] bg-[rgba(255,250,242,0.86)] p-8 shadow-[0_8px_30px_rgba(64,42,23,0.04)] transition-all hover:-translate-y-1 hover:shadow-[0_12px_40px_rgba(64,42,23,0.08)]">
                    <div className="mb-6 flex items-center justify-between">
                        <div className="flex items-center gap-4">
                            <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-[#d4ebd8] text-[#3c7a45]">
                                <BarChart3 size={24} />
                            </div>
                            <div>
                                <h3 className="font-[var(--font-display)] text-2xl text-[var(--ink-strong)]">
                                    Faturamento Médio por Categoria
                                </h3>
                                <p className="text-xs text-[var(--muted)]">Rentabilidade média cruzando faturamento com a disponibilidade do tipo de sala</p>
                            </div>
                        </div>
                    </div>

                    <div className="flex flex-col gap-3">
                        {metrics.faturamentoMedioPorTipo.length === 0 ? (
                            <p className="text-sm text-[var(--muted)]">Nenhum faturamento registrado ainda.</p>
                        ) : (
                            metrics.faturamentoMedioPorTipo.map(item => (
                                <div key={item.tipo} className="flex items-center justify-between rounded-xl bg-[rgba(255,255,255,0.6)] p-4 border border-[var(--line)]">
                                    <span className="font-medium text-[var(--ink-strong)]">{item.tipo || "Sem categoria"}</span>
                                    <span className="font-bold text-[var(--accent-deep)]">R$ {item.media.toFixed(2)} / sala</span>
                                </div>
                            ))
                        )}
                    </div>
                </div>
            </div>

        </div>
    );
};
