import { useEffect, useMemo, useState } from "react";
import { CalendarDays, Clock3, MapPin, Sparkles, X, LogOut } from "lucide-react";
import { Card } from "../components";
import { getApiErrorMessage } from "../services/auth";
import { listMyReservationsRequest, cancelReservationRequest } from "../services/reservas";
import type { ReservaResponse } from "../types/reserva";
import { Link, useNavigate } from "react-router-dom";

function formatDateTime(value: string) {
  const date = new Date(value);
  if (Number.isNaN(date.getTime())) {
    return value;
  }

  return new Intl.DateTimeFormat("pt-BR", {
    dateStyle: "medium",
    timeStyle: "short",
  }).format(date);
}

function formatCurrency(value: number) {
  return value.toLocaleString("pt-BR", { style: "currency", currency: "BRL" });
}

function formatStatus(status: string) {
  if (status === "CONFIRMADA") return "Confirmada";
  if (status === "ENCERRADA") return "Encerrada";
  return "Cancelada";
}

function statusStyle(status: string) {
  if (status === "CONFIRMADA") return "border-emerald-200 bg-emerald-50 text-emerald-900";
  if (status === "ENCERRADA") return "border-blue-200 bg-blue-50 text-blue-900";
  return "border-amber-200 bg-amber-50 text-amber-900";
}

export default function MyReservations() {
  const [reservations, setReservations] = useState<ReservaResponse[]>([]);
  const [isLoading, setIsLoading] = useState(true);
  const [errorMessage, setErrorMessage] = useState("");
  const [selectedReservation, setSelectedReservation] = useState<ReservaResponse | null>(null);
  const [isCancelling, setIsCancelling] = useState(false);
  const navigate = useNavigate();

  const handleGenerateReceipt = (reserva: ReservaResponse) => {
    const start = new Date(reserva.inicioAt);
    const end = new Date(reserva.fimAt);
    const diffHours = Math.max(1, Math.round((end.getTime() - start.getTime()) / (1000 * 60 * 60)));
    
    const stayValue = diffHours * reserva.valorHora;
    const services = reserva.recursosSelecionados.map(r => ({
      name: `${r.quantidade}x ${r.nome}`,
      price: r.valor * r.quantidade
    }));
    const servicesTotal = services.reduce((acc, s) => acc + s.price, 0);

    const extraFee = reserva.pendencias?.reduce((acc, p) => acc + (p.valorAdicional || 0), 0) || 0;
    const pendenciaReasons = reserva.pendencias?.map(p => p.descricao) || [];

    const total = stayValue + servicesTotal + extraFee;

    const checkoutData = {
      duration: `${diffHours} hora${diffHours > 1 ? 's' : ''}`,
      stayValue,
      extraFee,
      pendenciaReasons,
      services,
      total
    };

    const stayData = {
      roomName: reserva.salaNome,
      reservationTime: `${formatDateTime(reserva.inicioAt)} até ${formatDateTime(reserva.fimAt)}`
    };

    navigate('/end-stay', { state: { checkoutData, stayData, reservaId: reserva.id } });
  };

  const loadReservations = async () => {
    try {
      setIsLoading(true);
      const response = await listMyReservationsRequest();
      setReservations(response);
    } catch (error) {
      setErrorMessage(getApiErrorMessage(error, "Nao foi possivel carregar suas reservas."));
    } finally {
      setIsLoading(false);
    }
  };

  useEffect(() => {
    void loadReservations();
  }, []);

  const handleCancelReservation = async (id: string) => {
    if (!window.confirm("Tem certeza que deseja cancelar esta reserva?")) {
      return;
    }
    
    try {
      setIsCancelling(true);
      await cancelReservationRequest(id);
      setSelectedReservation(null);
      await loadReservations();
    } catch (error) {
      alert(getApiErrorMessage(error, "Não foi possível cancelar a reserva."));
    } finally {
      setIsCancelling(false);
    }
  };

  const hasReservations = useMemo(() => reservations.length > 0, [reservations]);

  return (
    <div className="grid gap-6">
      <section className="rounded-[2rem] border border-[var(--line)] bg-[linear-gradient(135deg,rgba(255,255,255,0.94),rgba(249,235,223,0.82))] p-6 md:p-8">
        <div className="flex flex-wrap items-center gap-3">
          <span className="rounded-full border border-[var(--line-strong)] bg-white px-3 py-1 text-[0.7rem] font-semibold uppercase tracking-[0.32em] text-[var(--accent-deep)]">
            Minhas reservas
          </span>
          <span className="rounded-full bg-[rgba(108,139,120,0.12)] px-3 py-1 text-[0.7rem] font-semibold uppercase tracking-[0.28em] text-[#496156]">
            Seus horários
          </span>
        </div>

        <h1 className="mt-6 font-[var(--font-display)] text-4xl leading-none text-[var(--ink-strong)] md:text-5xl">
          Veja o que você já reservou
        </h1>
        <p className="mt-4 max-w-2xl text-base leading-7 text-[var(--muted)]">
          Aqui ficam as salas que você já garantiu. Clique em uma reserva para ver endereço, horário e itens escolhidos.
        </p>

        <div className="mt-6">
          <Link
            to="/select-room"
            className="inline-flex items-center gap-2 rounded-full bg-[var(--ink-strong)] px-6 py-3 text-sm font-semibold uppercase tracking-[0.18em] !text-white transition hover:-translate-y-0.5"
          >
            Fazer nova reserva
          </Link>
        </div>
      </section>

      {errorMessage && (
        <div className="rounded-[1.2rem] border border-[#d08a7a] bg-[#fff0eb] px-4 py-3 text-sm text-[#8f452f]">
          {errorMessage}
        </div>
      )}

      {isLoading && (
        <Card className="p-8 text-center text-[var(--muted)]" rounded="rounded-[1.5rem]" shadow="shadow-none">
          Carregando suas reservas...
        </Card>
      )}

      {!isLoading && !hasReservations && !errorMessage && (
        <Card className="p-8 text-center" rounded="rounded-[1.5rem]" shadow="shadow-none">
          <CalendarDays className="mx-auto h-10 w-10 text-[var(--accent-deep)]" />
          <h2 className="mt-4 font-[var(--font-display)] text-3xl text-[var(--ink-strong)]">
            Você ainda não fez nenhuma reserva
          </h2>
          <p className="mt-3 text-sm leading-7 text-[var(--muted)]">
            Quando reservar uma sala, ela vai aparecer aqui para você acompanhar.
          </p>
        </Card>
      )}

      {!isLoading && hasReservations && (
        <section className="grid gap-4">
          {reservations.map((reservation) => (
            <button
              key={reservation.id}
              type="button"
              onClick={() => setSelectedReservation(reservation)}
              className="text-left"
            >
              <Card
                className="border border-[var(--line)] bg-white p-5 shadow-[0_18px_40px_rgba(64,42,23,0.05)] transition hover:-translate-y-0.5 hover:shadow-[0_24px_50px_rgba(64,42,23,0.08)]"
                rounded="rounded-[1.5rem]"
                shadow="shadow-none"
              >
                <div className="flex flex-col gap-4 md:flex-row md:items-start md:justify-between">
                  <div className="min-w-0">
                    <div className="flex items-center gap-2 text-[var(--accent-deep)]">
                      <Sparkles size={16} />
                      <span className="text-xs font-semibold uppercase tracking-[0.22em]">Sala reservada</span>
                    </div>
                    <h2 className="mt-3 font-[var(--font-display)] text-3xl text-[var(--ink-strong)]">
                      {reservation.salaNome}
                    </h2>
                    <div className="mt-4 flex flex-wrap gap-3 text-sm text-[var(--muted)]">
                      <span className="inline-flex items-center gap-2 rounded-full bg-[rgba(211,142,107,0.10)] px-4 py-2">
                        <MapPin size={15} />
                        {reservation.cidade}
                      </span>
                      <span className="inline-flex items-center gap-2 rounded-full bg-[rgba(108,139,120,0.10)] px-4 py-2">
                        <Clock3 size={15} />
                        {formatDateTime(reservation.inicioAt)} até {formatDateTime(reservation.fimAt)}
                      </span>
                    </div>
                  </div>

                  <span
                    className={`inline-flex shrink-0 items-center rounded-full border px-4 py-2 text-xs font-semibold uppercase tracking-[0.2em] ${statusStyle(
                      reservation.status
                    )}`}
                  >
                    {formatStatus(reservation.status)}
                  </span>
                </div>
              </Card>
            </button>
          ))}
        </section>
      )}

      {selectedReservation && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 px-4 py-6">
          <Card className="relative w-full max-w-3xl overflow-hidden border border-[var(--line)] bg-white p-6 md:p-8" rounded="rounded-[2rem]" shadow="shadow-[0_30px_90px_rgba(0,0,0,0.18)]">
            <button
              type="button"
              onClick={() => setSelectedReservation(null)}
              className="absolute right-4 top-4 inline-flex h-10 w-10 items-center justify-center rounded-full border border-[var(--line)] bg-white text-[var(--muted)] transition hover:bg-[rgba(211,142,107,0.08)] hover:text-[var(--ink-strong)]"
              aria-label="Fechar detalhes"
            >
              <X size={18} />
            </button>

            <div className="pr-10">
              <span className="rounded-full border border-[var(--line-strong)] bg-[rgba(211,142,107,0.12)] px-3 py-1 text-[0.68rem] font-semibold uppercase tracking-[0.28em] text-[var(--accent-deep)]">
                Detalhes da reserva
              </span>
              <h2 className="mt-4 font-[var(--font-display)] text-3xl leading-none text-[var(--ink-strong)]">
                {selectedReservation.salaNome}
              </h2>
              <p className="mt-3 text-sm leading-7 text-[var(--muted)]">
                Veja endereço, horário e os itens escolhidos nessa reserva.
              </p>
            </div>

            <div className="mt-6 grid gap-4 rounded-[1.5rem] border border-[var(--line)] bg-[rgba(249,235,223,0.35)] p-4 text-sm md:grid-cols-2">
              <div>
                <p className="text-[var(--muted)]">Endereço</p>
                <p className="mt-1 font-medium text-[var(--ink-strong)]">
                  {selectedReservation.rua} - {selectedReservation.bairro}, {selectedReservation.cidade}
                </p>
              </div>
              <div>
                <p className="text-[var(--muted)]">Horário</p>
                <p className="mt-1 font-medium text-[var(--ink-strong)]">
                  {formatDateTime(selectedReservation.inicioAt)} até {formatDateTime(selectedReservation.fimAt)}
                </p>
              </div>
              <div>
                <p className="text-[var(--muted)]">Valor da sala</p>
                <p className="mt-1 font-medium text-[var(--ink-strong)]">
                  {formatCurrency(selectedReservation.valorHora)} por hora
                </p>
              </div>
              <div>
                <p className="text-[var(--muted)]">Situação</p>
                <p className="mt-1 font-medium text-[var(--ink-strong)]">
                  {formatStatus(selectedReservation.status)}
                </p>
              </div>
            </div>

            <div className="mt-6">
              <h3 className="font-[var(--font-display)] text-2xl text-[var(--ink-strong)]">Itens escolhidos</h3>
              {selectedReservation.recursosSelecionados.length > 0 ? (
                <div className="mt-4 grid gap-3 md:grid-cols-2">
                  {selectedReservation.recursosSelecionados.map((resource) => (
                    <div
                      key={resource.recursoId}
                      className="rounded-[1.25rem] border border-[var(--line)] bg-white p-4"
                    >
                      <p className="text-sm font-semibold text-[var(--ink-strong)]">{resource.nome}</p>
                      <p className="mt-2 text-sm text-[var(--muted)]">
                        {resource.quantidade} unidade(s) • {formatCurrency(resource.valor)}
                      </p>
                    </div>
                  ))}
                </div>
              ) : (
                <div className="mt-4 rounded-[1.25rem] border border-dashed border-[var(--line)] bg-white px-6 py-8 text-center text-sm text-[var(--muted)]">
                  Nenhum item extra foi marcado nesta reserva.
                </div>
              )}
            </div>

            {selectedReservation.status === "CONFIRMADA" && (
              <div className="mt-8 flex justify-end gap-3 border-t border-[var(--line)] pt-6">
                <button
                  type="button"
                  onClick={() => handleCancelReservation(selectedReservation.id)}
                  disabled={isCancelling}
                  className="rounded-full bg-[var(--accent-deep)] px-6 py-2.5 text-sm font-semibold uppercase tracking-[0.15em] text-white transition hover:bg-[var(--accent)] disabled:opacity-50"
                >
                  {isCancelling ? "Cancelando..." : "Cancelar reserva"}
                </button>
                <button
                  type="button"
                  onClick={() => handleGenerateReceipt(selectedReservation)}
                  className="flex items-center gap-2 rounded-full bg-[var(--ink-strong)] px-6 py-2.5 text-sm font-semibold uppercase tracking-[0.15em] text-white transition hover:bg-[var(--accent-deep)]"
                >
                  <LogOut size={16} />
                  Encerrar estadia
                </button>
              </div>
            )}
          </Card>
        </div>
      )}
    </div>
  );
}
