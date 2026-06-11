import { useMemo, useState } from "react";
import { CalendarRange, CheckCircle2, ImageOff, Info, MapPin, Sparkles } from "lucide-react";
import { Button, Card } from "../../../components";
import { resolveRoomMediaUrl } from "../../../services/rooms";
import type { Room } from "../../../types/room";
import ReserveRoomModal from "./ReserveRoomModal";

interface ViewRoomProps {
  room: Room;
}

function formatPrice(value: number) {
  return value.toLocaleString("pt-BR", { style: "currency", currency: "BRL" });
}

function buildAddress(room: Room) {
  return `${room.ruaComplemento} - ${room.bairro}, ${room.cidade}`;
}

function resolveMapEmbedUrl(mapUrl: string | null) {
  if (!mapUrl) {
    return null;
  }

  if (mapUrl.includes("output=embed") || mapUrl.includes("/maps/embed")) {
    return mapUrl;
  }

  try {
    const parsed = new URL(mapUrl);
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
}

export default function ViewRoom({ room }: ViewRoomProps) {
  const [isReservationModalOpen, setIsReservationModalOpen] = useState(false);
  const [hasImageError, setHasImageError] = useState(false);

  const address = useMemo(() => buildAddress(room), [room]);
  const roomPrice = useMemo(() => formatPrice(room.valorHora), [room.valorHora]);
  const imageUrl = hasImageError ? "" : resolveRoomMediaUrl(room.imagemSalaUrl);
  const mapEmbedUrl = useMemo(() => resolveMapEmbedUrl(room.mapaUrl), [room.mapaUrl]);

  return (
    <div className="min-h-screen bg-[var(--paper)] px-4 py-6 sm:px-6 lg:px-10">
      <div className="mx-auto grid w-full max-w-6xl gap-6">
        <section className="rounded-[2rem] border border-[var(--line)] bg-white p-6 shadow-[0_18px_50px_rgba(64,42,23,0.06)] md:p-8">
          <div className="flex flex-wrap items-center gap-3">
            <span className="rounded-full border border-[var(--line-strong)] bg-[rgba(211,142,107,0.12)] px-3 py-1 text-[0.68rem] font-semibold uppercase tracking-[0.32em] text-[var(--accent-deep)]">
              Sala selecionada
            </span>
            <span className="rounded-full border border-[rgba(108,139,120,0.22)] bg-[rgba(108,139,120,0.08)] px-3 py-1 text-[0.68rem] font-semibold uppercase tracking-[0.28em] text-[#496156]">
              Reserva ativa
            </span>
          </div>

          <div className="mt-6 grid gap-6 lg:grid-cols-[1.2fr_0.8fr]">
            <div>
              <h1 className="font-[var(--font-display)] text-4xl leading-none text-[var(--ink-strong)] md:text-5xl">
                {room.nome}
              </h1>
              <p className="mt-4 max-w-3xl text-base leading-7 text-[var(--muted)] md:text-lg">
                Escolha período, consulte disponibilidade e confirme a reserva sem sair desta página.
              </p>

              <div className="mt-6 flex flex-wrap gap-3">
                <div className="inline-flex items-center gap-2 rounded-full border border-[var(--line)] bg-[rgba(211,142,107,0.08)] px-4 py-2 text-sm font-semibold text-[var(--ink-strong)]">
                  <MapPin size={16} className="text-[var(--accent-deep)]" />
                  {address}
                </div>
                <div className="inline-flex items-center gap-2 rounded-full border border-[var(--line)] bg-[rgba(108,139,120,0.08)] px-4 py-2 text-sm font-semibold text-[#35504B]">
                  <Sparkles size={16} className="text-[#4E7268]" />
                  {roomPrice} / hora
                </div>
              </div>
            </div>

            <Card
              className="border border-[var(--line)] bg-[rgba(255,255,255,0.72)] p-5 shadow-none"
              rounded="rounded-[1.5rem]"
              shadow="shadow-none"
            >
              <div className="flex items-center gap-3">
                <div className="flex h-11 w-11 items-center justify-center rounded-full bg-[rgba(211,142,107,0.14)] text-[var(--accent-deep)]">
                  <CalendarRange size={18} />
                </div>
                <div>
                  <p className="text-sm font-semibold text-[var(--ink-strong)]">Fluxo de reserva</p>
                  <p className="text-xs text-[var(--muted)]">Consulta e confirmação com validação real.</p>
                </div>
              </div>

              <ul className="mt-4 space-y-3 text-sm leading-6 text-[var(--muted)]">
                <li className="flex gap-2">
                  <CheckCircle2 size={16} className="mt-0.5 shrink-0 text-[#4E7268]" />
                  Sala existe e está ativa no backend.
                </li>
                <li className="flex gap-2">
                  <CheckCircle2 size={16} className="mt-0.5 shrink-0 text-[#4E7268]" />
                  Intervalo sem sobreposição com outra reserva confirmada.
                </li>
                <li className="flex gap-2">
                  <CheckCircle2 size={16} className="mt-0.5 shrink-0 text-[#4E7268]" />
                  Reserva confirmada com rechecagem transacional.
                </li>
              </ul>

              <Button
                text="Abrir reserva"
                onClick={() => setIsReservationModalOpen(true)}
                className="mt-5 text-sm uppercase tracking-[0.18em] !text-white hover:-translate-y-0.5"
                width="w-full"
              />
            </Card>
          </div>
        </section>

        <section className="grid gap-6 lg:grid-cols-[1fr_0.9fr]">
          <Card
            className="overflow-hidden border border-[var(--line)] bg-white shadow-[0_18px_50px_rgba(64,42,23,0.05)]"
            rounded="rounded-[2rem]"
            shadow="shadow-none"
          >
            <div className="aspect-[4/3] bg-[rgba(211,142,107,0.08)]">
              {mapEmbedUrl ? (
                <iframe
                  src={mapEmbedUrl}
                  className="h-full w-full border-0"
                  allowFullScreen
                  loading="lazy"
                  title={`Mapa para ${address}`}
                />
              ) : room.mapaUrl ? (
                <div className="flex h-full flex-col items-center justify-center gap-3 px-8 text-center text-[var(--muted)]">
                  <Info size={20} />
                  <p className="text-sm font-medium">Mapa disponível via link externo.</p>
                  <a
                    href={room.mapaUrl}
                    target="_blank"
                    rel="noreferrer"
                    className="inline-flex items-center justify-center rounded-full bg-[var(--ink-strong)] px-5 py-3 text-sm font-semibold text-white transition hover:-translate-y-0.5"
                  >
                    Abrir mapa
                  </a>
                </div>
              ) : (
                <div className="flex h-full items-center justify-center px-8 text-center text-[var(--muted)]">
                  Mapa não informado para esta sala.
                </div>
              )}
            </div>
          </Card>

          <Card
            className="overflow-hidden border border-[var(--line)] bg-white shadow-[0_18px_50px_rgba(64,42,23,0.05)]"
            rounded="rounded-[2rem]"
            shadow="shadow-none"
          >
            <div className="aspect-[4/3] bg-[#F5F2EA]">
              {imageUrl ? (
                <img
                  src={imageUrl}
                  alt={`Imagem da sala ${room.nome}`}
                  className="h-full w-full object-cover"
                  onError={() => setHasImageError(true)}
                />
              ) : (
                <div className="flex h-full flex-col items-center justify-center gap-3 px-8 text-center text-[#8D847B]">
                  <ImageOff className="h-10 w-10" />
                  <span className="text-sm font-medium">Imagem da sala indisponível.</span>
                </div>
              )}
            </div>
          </Card>
        </section>

        <section className="grid gap-6 lg:grid-cols-[1.1fr_0.9fr]">
          <Card
            className="border border-[var(--line)] bg-white p-6 shadow-[0_18px_50px_rgba(64,42,23,0.05)]"
            rounded="rounded-[2rem]"
            shadow="shadow-none"
          >
            <div className="flex flex-wrap items-start justify-between gap-4">
              <div>
                <h2 className="font-[var(--font-display)] text-3xl text-[var(--ink-strong)]">Recursos cadastrados</h2>
                <p className="mt-2 text-sm leading-6 text-[var(--muted)]">
                  Lista vinda da API. Sem mock, sem seleção artificial.
                </p>
              </div>
              <span className="rounded-full border border-[var(--line)] bg-[rgba(108,139,120,0.08)] px-4 py-2 text-sm font-semibold text-[#35504B]">
                {room.recursos.length} item(ns)
              </span>
            </div>

            <div className="mt-5 grid gap-4 md:grid-cols-2">
              {room.recursos.length > 0 ? (
                room.recursos.map((resource) => (
                  <article
                    key={resource.id}
                    className="rounded-[1.25rem] border border-[var(--line)] bg-[rgba(255,255,255,0.7)] p-4"
                  >
                    <div className="flex items-start justify-between gap-3">
                      <div>
                        <h3 className="text-base font-semibold text-[var(--ink-strong)]">{resource.nome}</h3>
                        <p className="mt-1 text-sm text-[var(--muted)]">{resource.quantidade} disponível(is)</p>
                      </div>
                      <span className="rounded-full bg-[rgba(211,142,107,0.12)] px-3 py-1 text-xs font-semibold text-[var(--accent-deep)]">
                        {formatPrice(resource.valor)}
                      </span>
                    </div>
                  </article>
                ))
              ) : (
                <div className="rounded-[1.25rem] border border-dashed border-[var(--line)] bg-[rgba(255,255,255,0.72)] px-6 py-8 text-center text-sm text-[var(--muted)] md:col-span-2">
                  Nenhum recurso adicional cadastrado para esta sala.
                </div>
              )}
            </div>
          </Card>

          <Card
            className="border border-[var(--line)] bg-[linear-gradient(135deg,rgba(255,255,255,0.95),rgba(249,235,223,0.84))] p-6 shadow-[0_18px_50px_rgba(64,42,23,0.05)]"
            rounded="rounded-[2rem]"
            shadow="shadow-none"
          >
            <h2 className="font-[var(--font-display)] text-3xl text-[var(--ink-strong)]">Próximo passo</h2>
            <p className="mt-3 text-sm leading-7 text-[var(--muted)]">
              Abra o fluxo, informe início e fim, consulte disponibilidade e finalize a reserva com segurança.
            </p>

            <div className="mt-6 grid gap-3 rounded-[1.5rem] border border-[var(--line)] bg-white p-4">
              <div className="flex items-center justify-between gap-4 text-sm">
                <span className="text-[var(--muted)]">Sala</span>
                <span className="font-medium text-[var(--ink-strong)]">{room.nome}</span>
              </div>
              <div className="flex items-center justify-between gap-4 text-sm">
                <span className="text-[var(--muted)]">Capacidade</span>
                <span className="font-medium text-[var(--ink-strong)]">{room.capacidade} pessoas</span>
              </div>
              <div className="flex items-center justify-between gap-4 text-sm">
                <span className="text-[var(--muted)]">Tipo</span>
                <span className="font-medium text-[var(--ink-strong)]">{room.tipo}</span>
              </div>
            </div>

            <Button
              text="Reservar agora"
              onClick={() => setIsReservationModalOpen(true)}
              className="mt-6 text-sm uppercase tracking-[0.18em] !text-white hover:-translate-y-0.5"
              width="w-full"
            />
          </Card>
        </section>
      </div>

      <ReserveRoomModal
        isOpen={isReservationModalOpen}
        room={room}
        onClose={() => setIsReservationModalOpen(false)}
      />
    </div>
  );
}
