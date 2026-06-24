import { ArrowRight, CalendarClock, DoorOpen, ShieldCheck, Sparkles } from "lucide-react";
import { Link } from "react-router-dom";
import { useAuth } from "../contexts/AuthContext";
import { maskCPFCNPJ } from "../utils/masks";

const actionCopy = {
  Cliente: {
    title: "Reserve ambientes com clareza e ritmo.",
    description: "Encontre salas, organize sua rotina e acompanhe seus dados em um ambiente simples de usar.",
    primaryHref: "/select-room",
    primaryLabel: "Buscar salas",
    secondaryHref: "/profile",
    secondaryLabel: "Revisar perfil",
  },
  Dono: {
    title: "Gerencie operacao e vitrine do seu coworking.",
    description: "Centralize sua conta, acompanhe suas salas e mantenha sua operação acessível em um só lugar.",
    primaryHref: "/resources",
    primaryLabel: "Ver salas",
    secondaryHref: "/profile",
    secondaryLabel: "Dados da conta",
  },
} as const;

export default function Home() {
  const { user } = useAuth();
  const tone = user ? actionCopy[user.tipo] : actionCopy.Cliente;
  const quickActions = user?.tipo === "Dono"
    ? [
      {
        title: "Minhas salas",
        text: "Consulte ambientes publicados e acompanhe o que está disponível hoje.",
        href: "/resources",
        cta: "Abrir gestão",
        icon: DoorOpen,
      },
      {
        title: "Nova sala",
        text: "Cadastre um novo espaço e amplie as opções oferecidas no CO-Hub.",
        href: "/create-room",
        cta: "Cadastrar sala",
        icon: Sparkles,
      },
      {
        title: "Próximas reservas",
        text: "3 reservas previstas para esta semana. Use este atalho para acompanhar a agenda.",
        href: "/resources",
        cta: "Ver agenda",
        icon: CalendarClock,
      },
    ]
    : [
      {
        title: "Buscar salas",
        text: "Encontre espaços disponíveis e avance para o fluxo de reserva.",
        href: "/select-room",
        cta: "Explorar agora",
        icon: DoorOpen,
      },
      {
        title: "Minhas reservas",
        text: "Veja suas reservas já feitas e acompanhe cada horário.",
        href: "/minhas-reservas",
        cta: "Ver reservas",
        icon: CalendarClock,
      },
      {
        title: "Minha conta",
        text: "Revise seus dados e mantenha seu cadastro sempre atualizado.",
        href: "/profile",
        cta: "Abrir perfil",
        icon: ShieldCheck,
      },
    ];

  return (
    <div className="grid gap-6">
      <section className="grid gap-6 lg:grid-cols-[1.3fr_0.9fr]">
        <div className="rounded-[2rem] border border-[var(--line)] bg-[linear-gradient(135deg,rgba(255,255,255,0.92),rgba(249,235,223,0.88))] p-6 md:p-8">
          <div className="flex flex-wrap items-center gap-3">
            <span className="rounded-full border border-[var(--line-strong)] bg-white px-3 py-1 text-[0.7rem] font-semibold uppercase tracking-[0.32em] text-[var(--accent-deep)]">
              Home
            </span>
            <span className="rounded-full bg-[rgba(108,139,120,0.12)] px-3 py-1 text-[0.7rem] font-semibold uppercase tracking-[0.28em] text-[#496156]">
              Área principal
            </span>
          </div>

          <h2 className="mt-6 max-w-3xl font-[var(--font-display)] text-5xl leading-[0.95] text-[var(--ink-strong)] md:text-6xl">
            {tone.title}
          </h2>
          <p className="mt-5 max-w-2xl text-lg leading-8 text-[var(--muted)]">
            {tone.description}
          </p>

          <div className="mt-8 flex flex-wrap gap-3">
            <Link
              to={tone.primaryHref}
              className="inline-flex items-center gap-2 rounded-full bg-[var(--ink-strong)] px-6 py-3 text-sm font-semibold uppercase tracking-[0.18em] !text-white transition hover:-translate-y-0.5"
            >
              {tone.primaryLabel}
              <ArrowRight size={16} />
            </Link>
            <Link
              to={tone.secondaryHref}
              className="inline-flex items-center gap-2 rounded-full border border-[var(--line-strong)] bg-white px-6 py-3 text-sm font-semibold uppercase tracking-[0.18em] text-[var(--ink-strong)] transition hover:-translate-y-0.5"
            >
              {tone.secondaryLabel}
            </Link>
          </div>
        </div>

        <div className="rounded-[2rem] border border-[var(--line)] bg-[var(--ink-strong)] p-6 text-[var(--paper)] md:p-8">
          <span className="text-[0.72rem] uppercase tracking-[0.34em] text-[rgba(255,243,232,0.62)]">Sessao</span>
          <h3 className="mt-4 font-[var(--font-display)] text-4xl leading-none">
            {user?.nome ?? "Usuario"}
          </h3>
          <p className="mt-4 text-sm leading-7 text-[rgba(255,243,232,0.78)]">
            Sua área reúne acesso rápido, dados da conta e caminhos principais para usar a plataforma com autonomia.
          </p>

          <div className="mt-8 grid gap-3">
            <div className="rounded-[1.5rem] border border-[rgba(255,255,255,0.12)] bg-[rgba(255,255,255,0.06)] p-4">
              <p className="text-[0.68rem] uppercase tracking-[0.3em] text-[rgba(255,243,232,0.6)]">Email</p>
              <p className="mt-2 truncate text-base font-medium">{user?.email}</p>
            </div>
            <div className="rounded-[1.5rem] border border-[rgba(255,255,255,0.12)] bg-[rgba(255,255,255,0.06)] p-4">
              <p className="text-[0.68rem] uppercase tracking-[0.3em] text-[rgba(255,243,232,0.6)]">Documento</p>
              <p className="mt-2 text-base font-medium">{user?.documento ? maskCPFCNPJ(user.documento) : ""}</p>
            </div>
          </div>
        </div>
      </section>

      <section className="grid gap-4 md:grid-cols-3">
        {quickActions.map((item) => {
          const Icon = item.icon;
          return (
            <article
              key={item.title}
              className="rounded-[1.7rem] border border-[var(--line)] bg-[rgba(255,255,255,0.72)] p-5 shadow-[0_10px_28px_rgba(64,42,23,0.04)]"
            >
              <div className="flex h-12 w-12 items-center justify-center rounded-full bg-[rgba(211,142,107,0.18)] text-[var(--accent-deep)]">
                <Icon size={20} />
              </div>
              <h3 className="mt-5 font-[var(--font-display)] text-3xl leading-none text-[var(--ink-strong)]">{item.title}</h3>
              <p className="mt-3 text-sm leading-7 text-[var(--muted)]">{item.text}</p>
              <Link
                to={item.href}
                className="mt-6 inline-flex items-center gap-2 text-sm font-semibold uppercase tracking-[0.18em] text-[var(--accent-deep)] transition hover:translate-x-0.5"
              >
                {item.cta}
                <ArrowRight size={15} />
              </Link>
            </article>
          );
        })}
      </section>
    </div>
  );
}
