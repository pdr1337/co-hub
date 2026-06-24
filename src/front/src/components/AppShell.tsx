import { LayoutDashboard, LogOut, UserRound, CalendarDays, DoorOpen, ClipboardList, TrendingUp } from "lucide-react";
import { NavLink, Outlet, useLocation } from "react-router-dom";
import { useAuth } from "../contexts/AuthContext";

const navItems = [
  { to: "/home", label: "Home", icon: LayoutDashboard },
  { to: "/profile", label: "Perfil", icon: UserRound },
  { to: "/resources", label: "Salas", icon: DoorOpen },
  { to: "/select-room", label: "Reservar", icon: CalendarDays },
];

function initials(name: string) {
  return name
    .split(" ")
    .slice(0, 2)
    .map((part) => part[0]?.toUpperCase() ?? "")
    .join("");
}

export default function AppShell() {
  const { user, logout } = useAuth();
  const location = useLocation();

  const getVisibleNavItems = () => {
    let items = [...navItems];
    if (user?.tipo === "Dono") {
      items.push({ to: "/servicos-prestados", label: "Serviços prestados", icon: ClipboardList });
      items.push({ to: "/gestao", label: "Menu do Gestor", icon: TrendingUp });
    } else {
      items.push({ to: "/minhas-reservas", label: "Minhas reservas", icon: ClipboardList });
      items = items.filter((item) => item.to !== "/resources"); // only Owner sees Salas
    }
    return items;
  };

  const visibleNavItems = getVisibleNavItems();

  return (
    <div className="h-screen overflow-hidden bg-[var(--bg)] text-[var(--ink)]">
      <div className="pointer-events-none fixed inset-0 opacity-80">
        <div className="absolute left-[8%] top-[9%] h-72 w-72 rounded-full bg-[radial-gradient(circle,_rgba(211,142,107,0.18),_transparent_70%)]" />
        <div className="absolute bottom-[8%] right-[5%] h-80 w-80 rounded-full bg-[radial-gradient(circle,_rgba(108,139,120,0.14),_transparent_72%)]" />
        <div className="absolute inset-0 bg-[linear-gradient(135deg,rgba(255,255,255,0.22)_0,transparent_40%,rgba(51,39,27,0.03)_100%)]" />
      </div>

      <div className="relative mx-auto flex h-full min-h-0 w-full max-w-[1440px] flex-col px-4 py-4 md:px-6 lg:flex-row lg:gap-6 lg:px-8">
        <aside className="mb-4 flex shrink-0 flex-col rounded-[2rem] border border-[var(--line)] bg-[rgba(255,250,242,0.86)] p-4 shadow-[0_18px_50px_rgba(64,42,23,0.08)] backdrop-blur lg:mb-0 lg:h-[calc(100vh-2rem)] lg:w-[300px] lg:p-6">
          <div className="mb-8 flex items-start justify-between gap-4">
            <div>
              <p className="text-[0.72rem] font-semibold uppercase tracking-[0.42em] text-[var(--muted)]">CO-HUB</p>
              <h1 className="mt-2 font-[var(--font-display)] text-4xl leading-none text-[var(--ink-strong)]">Portal</h1>
            </div>
            <div className="rounded-full border border-[var(--line)] bg-[rgba(255,255,255,0.85)] px-3 py-1 text-[0.68rem] font-semibold uppercase tracking-[0.28em] text-[var(--accent-deep)]">
              Área pessoal
            </div>
          </div>

          {user && (
            <div className="mb-8 rounded-[1.6rem] border border-[var(--line)] bg-[linear-gradient(145deg,rgba(255,255,255,0.9),rgba(246,233,221,0.75))] p-4">
              <div className="flex items-center gap-4">
                <div className="flex h-14 w-14 items-center justify-center rounded-full bg-[var(--accent)] font-semibold text-[var(--ink-strong)] shadow-[inset_0_1px_0_rgba(255,255,255,0.6)]">
                  {initials(user.nome)}
                </div>
                <div className="min-w-0">
                  <p className="truncate font-[var(--font-display)] text-2xl text-[var(--ink-strong)]">{user.nome}</p>
                  <p className="truncate text-sm text-[var(--muted)]">{user.email}</p>
                </div>
              </div>
              <div className="mt-4 flex items-center justify-between rounded-[1.2rem] bg-[rgba(255,255,255,0.78)] px-4 py-3 text-sm">
                <span className="text-[var(--muted)]">Perfil</span>
                <strong className="font-semibold text-[var(--accent-deep)]">{user.tipo}</strong>
              </div>
            </div>
          )}

          <nav className="grid gap-2">
            {visibleNavItems.map((item) => {
              const Icon = item.icon;
              return (
                <NavLink
                  key={item.to}
                  to={item.to}
                  className={({ isActive }) =>
                    `group flex items-center justify-between rounded-[1.4rem] border px-4 py-3 transition-all ${isActive
                      ? "border-[var(--accent-deep)] bg-[var(--ink-strong)] !text-white shadow-[0_18px_32px_rgba(51,39,27,0.16)]"
                      : "border-transparent bg-[rgba(255,255,255,0.65)] text-[var(--ink)] hover:border-[var(--line-strong)] hover:bg-white"
                    }`
                  }
                >
                  <span className="flex items-center gap-3 text-inherit">
                    <Icon size={18} />
                    <span className="font-medium text-inherit">{item.label}</span>
                  </span>
                  <span className={`text-[0.65rem] uppercase tracking-[0.3em] ${location.pathname === item.to ? "text-white/70" : "opacity-60"}`}>
                    {location.pathname === item.to ? "ativo" : "abrir"}
                  </span>
                </NavLink>
              );
            })}
          </nav>

          <button
            type="button"
            onClick={() => void logout()}
            className="mt-auto flex items-center justify-between rounded-[1.5rem] border border-[var(--line)] bg-[rgba(255,255,255,0.78)] px-4 py-3 text-left transition hover:-translate-y-0.5 hover:border-[var(--accent-deep)] hover:bg-white"
          >
            <span>
              <span className="block text-[0.7rem] uppercase tracking-[0.32em] text-[var(--muted)]">Conta</span>
              <span className="mt-1 block font-semibold text-[var(--ink-strong)]">Sair da plataforma</span>
            </span>
            <LogOut size={18} className="text-[var(--accent-deep)]" />
          </button>
        </aside>

        <main className="relative min-h-0 min-w-0 flex-1 overflow-hidden rounded-[2rem] border border-[var(--line)] bg-[rgba(255,248,240,0.84)] shadow-[0_24px_60px_rgba(64,42,23,0.08)] backdrop-blur lg:h-[calc(100vh-2rem)]">
          <div className="h-full overflow-y-auto p-4 md:p-6 lg:p-8">
            <Outlet />
          </div>
        </main>
      </div>
    </div>
  );
}
