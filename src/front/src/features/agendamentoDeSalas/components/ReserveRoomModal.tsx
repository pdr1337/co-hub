import { useEffect, useMemo, useState } from "react";
import { AlertCircle, CalendarClock, CheckCircle2, LoaderCircle, X } from "lucide-react";
import { Button, Card } from "../../../components";
import { getApiErrorMessage } from "../../../services/auth";
import { checkRoomAvailabilityRequest, confirmRoomReservationRequest } from "../../../services/reservas";
import { useAuth } from "../../../contexts/AuthContext";
import type { ReservaResponse } from "../../../types/reserva";
import type { Room } from "../../../types/room";

interface ReserveRoomModalProps {
  isOpen: boolean;
  room: Room;
  onClose: () => void;
}

function toDateTimeLocalValue(date: Date) {
  const year = date.getFullYear();
  const month = String(date.getMonth() + 1).padStart(2, "0");
  const day = String(date.getDate()).padStart(2, "0");
  const hours = String(date.getHours()).padStart(2, "0");
  const minutes = String(date.getMinutes()).padStart(2, "0");
  return `${year}-${month}-${day}T${hours}:${minutes}`;
}

function buildDefaultPeriod() {
  const start = new Date();
  start.setMinutes(start.getMinutes() + 60);
  start.setSeconds(0, 0);

  const alignedStart = new Date(start);
  alignedStart.setMinutes(Math.ceil(alignedStart.getMinutes() / 30) * 30);

  if (alignedStart.getMinutes() === 60) {
    alignedStart.setHours(alignedStart.getHours() + 1, 0, 0, 0);
  }

  const end = new Date(alignedStart);
  end.setHours(end.getHours() + 1);

  return {
    inicioAt: toDateTimeLocalValue(alignedStart),
    fimAt: toDateTimeLocalValue(end),
  };
}

function formatLocalDateTime(value: string) {
  if (!value) {
    return "-";
  }

  const date = new Date(value);
  if (Number.isNaN(date.getTime())) {
    return value;
  }

  return new Intl.DateTimeFormat("pt-BR", {
    dateStyle: "full",
    timeStyle: "short",
  }).format(date);
}

function formatCurrency(value: number) {
  return value.toLocaleString("pt-BR", { style: "currency", currency: "BRL" });
}

function validatePeriod(inicioAt: string, fimAt: string) {
  if (!inicioAt || !fimAt) {
    return "Preencha início e fim.";
  }

  const inicio = new Date(inicioAt);
  const fim = new Date(fimAt);

  if (Number.isNaN(inicio.getTime()) || Number.isNaN(fim.getTime())) {
    return "Período inválido.";
  }

  if (fim <= inicio) {
    return "Fim precisa ser maior que início.";
  }

  if (inicio < new Date()) {
    return "Início precisa ser futuro.";
  }

  return null;
}

export default function ReserveRoomModal({ isOpen, room, onClose }: ReserveRoomModalProps) {
  const { user } = useAuth();
  const [inicioAt, setInicioAt] = useState("");
  const [fimAt, setFimAt] = useState("");
  const [selectedResourceIds, setSelectedResourceIds] = useState<string[]>([]);
  const [isChecking, setIsChecking] = useState(false);
  const [isConfirming, setIsConfirming] = useState(false);
  const [errorMessage, setErrorMessage] = useState("");
  const [availabilityChecked, setAvailabilityChecked] = useState(false);
  const [availability, setAvailability] = useState<boolean | null>(null);
  const [reservation, setReservation] = useState<ReservaResponse | null>(null);

  const canReserve = user?.tipo === "Cliente";

  useEffect(() => {
    if (!isOpen) {
      return;
    }

    const defaults = buildDefaultPeriod();
    setInicioAt(defaults.inicioAt);
    setFimAt(defaults.fimAt);
    setSelectedResourceIds([]);
    setIsChecking(false);
    setIsConfirming(false);
    setErrorMessage("");
    setAvailabilityChecked(false);
    setAvailability(null);
    setReservation(null);
  }, [isOpen, room.id]);

  useEffect(() => {
    if (!isOpen) {
      return;
    }

    setAvailabilityChecked(false);
    setAvailability(null);
    setReservation(null);
    setErrorMessage("");
  }, [inicioAt, fimAt, isOpen]);

  const periodError = useMemo(() => validatePeriod(inicioAt, fimAt), [inicioAt, fimAt]);
  const selectedResources = useMemo(
    () => room.recursos.filter((resource) => selectedResourceIds.includes(resource.id)),
    [room.recursos, selectedResourceIds]
  );

  if (!isOpen) {
    return null;
  }

  async function handleCheckAvailability() {
    const validationError = validatePeriod(inicioAt, fimAt);
    if (validationError) {
      setErrorMessage(validationError);
      return;
    }

    setIsChecking(true);
    setErrorMessage("");

    try {
      const response = await checkRoomAvailabilityRequest({
        salaId: room.id,
        inicioAt,
        fimAt,
      });

      setAvailabilityChecked(true);
      setAvailability(response.disponivel);

      if (!response.disponivel) {
        setErrorMessage("Essa sala já está ocupada nesse horário.");
      }
    } catch (error) {
      setAvailabilityChecked(false);
      setAvailability(null);
      setErrorMessage(getApiErrorMessage(error, "Nao foi possivel consultar disponibilidade."));
    } finally {
      setIsChecking(false);
    }
  }

  async function handleConfirmReservation() {
    if (!canReserve || !user) {
      setErrorMessage("Você precisa estar logado para confirmar a reserva.");
      return;
    }

    const validationError = validatePeriod(inicioAt, fimAt);
    if (validationError) {
      setErrorMessage(validationError);
      return;
    }

    if (!availabilityChecked) {
      setErrorMessage("Confira a disponibilidade antes de finalizar.");
      return;
    }

    if (!availability) {
      setErrorMessage("Essa sala não está livre nesse horário.");
      return;
    }

    setIsConfirming(true);
    setErrorMessage("");

    try {
      const response = await confirmRoomReservationRequest({
        clienteId: user.id,
        salaId: room.id,
        inicioAt,
        fimAt,
        recursoIds: selectedResourceIds,
      });

      setReservation(response);
      setAvailability(true);
      setAvailabilityChecked(true);
    } catch (error) {
      setErrorMessage(getApiErrorMessage(error, "Nao foi possivel confirmar a reserva."));
    } finally {
      setIsConfirming(false);
    }
  }

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 px-4 py-6"
      onClick={onClose}
    >
      <div className="w-full max-w-2xl" onClick={(event) => event.stopPropagation()}>
        <Card
          className="relative overflow-hidden border border-[var(--line)] bg-white p-6 shadow-[0_30px_90px_rgba(0,0,0,0.18)] md:p-8"
          rounded="rounded-[2rem]"
          shadow="shadow-none"
        >
          <button
            type="button"
            onClick={onClose}
            className="absolute right-4 top-4 inline-flex h-10 w-10 items-center justify-center rounded-full border border-[var(--line)] bg-white text-[var(--muted)] transition hover:bg-[rgba(211,142,107,0.08)] hover:text-[var(--ink-strong)]"
            aria-label="Fechar modal"
          >
            <X size={18} />
          </button>

          <div className="pr-10">
            <span className="rounded-full border border-[var(--line-strong)] bg-[rgba(211,142,107,0.12)] px-3 py-1 text-[0.68rem] font-semibold uppercase tracking-[0.28em] text-[var(--accent-deep)]">
              Reserva
            </span>
            <h2 className="mt-4 font-[var(--font-display)] text-3xl leading-none text-[var(--ink-strong)]">
              {room.nome}
            </h2>
            <p className="mt-3 text-sm leading-7 text-[var(--muted)]">
              Escolha o horário e marque os itens que você quer usar na sala.
            </p>
          </div>

          <div className="mt-6 grid gap-4 rounded-[1.5rem] border border-[var(--line)] bg-[rgba(249,235,223,0.45)] p-4 text-sm">
            <div className="flex items-center justify-between gap-4">
              <span className="text-[var(--muted)]">Sala</span>
              <span className="font-medium text-[var(--ink-strong)]">{room.nome}</span>
            </div>
            <div className="flex items-center justify-between gap-4">
              <span className="text-[var(--muted)]">Capacidade</span>
              <span className="font-medium text-[var(--ink-strong)]">{room.capacidade} pessoas</span>
            </div>
            <div className="flex items-center justify-between gap-4">
              <span className="text-[var(--muted)]">Valor</span>
              <span className="font-medium text-[var(--ink-strong)]">
                {formatCurrency(room.valorHora)} por hora
              </span>
            </div>
          </div>

          {!canReserve && (
            <div className="mt-4 flex items-start gap-3 rounded-[1.25rem] border border-amber-200 bg-amber-50 px-4 py-3 text-sm text-amber-900">
              <AlertCircle size={18} className="mt-0.5 shrink-0" />
              <p>Você pode consultar os dados da sala, mas a confirmação fica disponível para cliente logado.</p>
            </div>
          )}

          {errorMessage && (
            <div className="mt-4 rounded-[1.25rem] border border-red-200 bg-red-50 px-4 py-3 text-sm text-red-800">
              {errorMessage}
            </div>
          )}

          {reservation && (
            <div className="mt-4 rounded-[1.25rem] border border-emerald-200 bg-emerald-50 px-4 py-4 text-sm text-emerald-900">
              <div className="flex items-center gap-2 font-semibold">
                <CheckCircle2 size={18} />
                Reserva confirmada
              </div>
              <div className="mt-3 grid gap-2">
                <div className="flex items-center justify-between gap-4">
                  <span>Período</span>
                  <span className="font-medium text-right">
                    {formatLocalDateTime(reservation.inicioAt)} até {formatLocalDateTime(reservation.fimAt)}
                  </span>
                </div>
                <div className="flex items-center justify-between gap-4">
                  <span>Status</span>
                  <span className="font-medium">{reservation.status}</span>
                </div>
                {selectedResources.length > 0 && (
                  <div className="flex items-start justify-between gap-4">
                    <span>Itens escolhidos</span>
                    <span className="font-medium text-right">
                      {selectedResources.map((resource) => resource.nome).join(", ")}
                    </span>
                  </div>
                )}
              </div>
            </div>
          )}

          <div className="mt-6 grid gap-4 md:grid-cols-2">
            <label className="grid gap-2">
              <span className="text-sm font-medium text-[var(--ink-strong)]">Início</span>
              <input
                type="datetime-local"
                value={inicioAt}
                onChange={(event) => setInicioAt(event.target.value)}
                className="w-full rounded-[1.1rem] border border-[var(--line)] bg-white px-4 py-3 text-sm text-[var(--ink-strong)] outline-none transition focus:border-[var(--accent-deep)]"
              />
            </label>

            <label className="grid gap-2">
              <span className="text-sm font-medium text-[var(--ink-strong)]">Fim</span>
              <input
                type="datetime-local"
                value={fimAt}
                onChange={(event) => setFimAt(event.target.value)}
                className="w-full rounded-[1.1rem] border border-[var(--line)] bg-white px-4 py-3 text-sm text-[var(--ink-strong)] outline-none transition focus:border-[var(--accent-deep)]"
              />
            </label>
          </div>

          {periodError && !errorMessage && (
            <p className="mt-3 text-sm text-amber-700">{periodError}</p>
          )}

          <div className="mt-6">
            <div className="flex items-start justify-between gap-4">
              <div>
                <h3 className="font-[var(--font-display)] text-2xl text-[var(--ink-strong)]">
                  O que você quer usar?
                </h3>
                <p className="mt-2 text-sm leading-7 text-[var(--muted)]">
                  Marque os itens que deseja incluir nesta reserva.
                </p>
              </div>
              <span className="rounded-full border border-[var(--line)] bg-[rgba(108,139,120,0.08)] px-4 py-2 text-xs font-semibold uppercase tracking-[0.18em] text-[#35504B]">
                {selectedResources.length} selecionado(s)
              </span>
            </div>

            {room.recursos.length > 0 ? (
              <div className="mt-4 grid gap-3 md:grid-cols-2">
                {room.recursos.map((resource) => {
                  const isSelected = selectedResourceIds.includes(resource.id);

                  return (
                    <label
                      key={resource.id}
                      className={`flex cursor-pointer items-start gap-3 rounded-[1.25rem] border p-4 transition ${
                        isSelected
                          ? "border-[var(--accent-deep)] bg-[rgba(211,142,107,0.10)]"
                          : "border-[var(--line)] bg-white hover:bg-[rgba(249,235,223,0.30)]"
                      }`}
                    >
                      <input
                        type="checkbox"
                        checked={isSelected}
                        onChange={() => {
                          setSelectedResourceIds((current) =>
                            current.includes(resource.id)
                              ? current.filter((id) => id !== resource.id)
                              : [...current, resource.id]
                          );
                        }}
                        className="mt-1 h-4 w-4 rounded border-[var(--line)] text-[var(--accent-deep)] focus:ring-[var(--accent-deep)]"
                      />
                      <div className="min-w-0 flex-1">
                        <div className="flex items-start justify-between gap-3">
                          <h4 className="text-sm font-semibold text-[var(--ink-strong)]">{resource.nome}</h4>
                          <span className="rounded-full bg-[rgba(211,142,107,0.12)] px-2.5 py-1 text-xs font-semibold text-[var(--accent-deep)]">
                            {formatCurrency(resource.valor)}
                          </span>
                        </div>
                        <p className="mt-2 text-xs leading-6 text-[var(--muted)]">
                          {resource.quantidade} disponível(is) para esta sala.
                        </p>
                      </div>
                    </label>
                  );
                })}
              </div>
            ) : (
              <div className="mt-4 rounded-[1.25rem] border border-dashed border-[var(--line)] bg-white px-6 py-8 text-center text-sm text-[var(--muted)]">
                Esta sala não tem itens extras cadastrados.
              </div>
            )}

            {selectedResources.length > 0 && (
              <div className="mt-4 rounded-[1.25rem] border border-[var(--line)] bg-[rgba(249,235,223,0.35)] px-4 py-4">
                <p className="text-sm font-semibold text-[var(--ink-strong)]">Itens escolhidos</p>
                <p className="mt-2 text-sm leading-7 text-[var(--muted)]">
                  {selectedResources.map((resource) => resource.nome).join(", ")}
                </p>
              </div>
            )}
          </div>

          {availabilityChecked && availability !== null && (
            <div
              className={`mt-4 rounded-[1.25rem] px-4 py-3 text-sm ${
                availability
                  ? "border border-emerald-200 bg-emerald-50 text-emerald-900"
                  : "border border-amber-200 bg-amber-50 text-amber-900"
              }`}
            >
              {availability ? "Sala disponível para reservar." : "Sala ocupada nesse horário."}
            </div>
          )}

          <div className="mt-6 flex flex-col gap-3 sm:flex-row">
            <Button
              text={isChecking ? "Consultando..." : "Verificar disponibilidade"}
              onClick={() => void handleCheckAvailability()}
              width="w-full"
              className="text-sm uppercase tracking-[0.16em] !text-white hover:-translate-y-0.5"
              disabled={isChecking || isConfirming}
            />
            <Button
              text={isConfirming ? "Finalizando..." : "Confirmar reserva"}
              onClick={() => void handleConfirmReservation()}
              width="w-full"
              bgColor="bg-[#35504B]"
              className="text-sm uppercase tracking-[0.16em] !text-white hover:-translate-y-0.5"
              disabled={isConfirming || isChecking || !canReserve || !availabilityChecked || !availability}
            />
          </div>

          <div className="mt-4 flex items-center gap-2 text-xs uppercase tracking-[0.2em] text-[var(--muted)]">
            {isChecking || isConfirming ? <LoaderCircle size={14} className="animate-spin" /> : <CalendarClock size={14} />}
            Vamos confirmar a sala outra vez antes de salvar.
          </div>
        </Card>
      </div>
    </div>
  );
}
