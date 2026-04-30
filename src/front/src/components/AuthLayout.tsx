import type { PropsWithChildren, ReactNode } from "react";

interface AuthLayoutProps extends PropsWithChildren {
  eyebrow: string;
  title: string;
  description: string;
  aside?: ReactNode;
}

export default function AuthLayout({
  children,
  eyebrow,
  title,
  description,
  aside,
}: AuthLayoutProps) {
  return (
    <div className="relative flex min-h-screen items-center justify-center overflow-hidden px-4 py-10 md:px-8">
      <div className="pointer-events-none absolute inset-0">
        <div className="absolute left-[10%] top-[8%] h-80 w-80 rounded-full bg-[radial-gradient(circle,_rgba(211,142,107,0.22),_transparent_70%)]" />
        <div className="absolute bottom-[6%] right-[8%] h-96 w-96 rounded-full bg-[radial-gradient(circle,_rgba(108,139,120,0.14),_transparent_72%)]" />
      </div>

      <div className="relative grid w-full max-w-6xl overflow-hidden rounded-[2.4rem] border border-[var(--line)] bg-[rgba(255,250,242,0.88)] shadow-[0_28px_90px_rgba(64,42,23,0.12)] backdrop-blur lg:grid-cols-[1.05fr_0.95fr]">
        <section className="flex flex-col justify-between border-b border-[var(--line)] bg-[linear-gradient(160deg,rgba(255,255,255,0.92),rgba(247,234,223,0.8))] p-8 md:p-10 lg:border-b-0 lg:border-r">
          <div>
            <p className="text-[0.72rem] font-semibold uppercase tracking-[0.42em] text-[var(--accent-deep)]">{eyebrow}</p>
            <h1 className="mt-5 max-w-xl font-[var(--font-display)] text-5xl leading-[0.92] text-[var(--ink-strong)] md:text-6xl">
              {title}
            </h1>
            <p className="mt-6 max-w-lg text-base leading-8 text-[var(--muted)] md:text-lg">
              {description}
            </p>
          </div>

          <div className="mt-10 grid gap-4">
            {aside ?? (
              <div className="grid gap-4 md:grid-cols-2">
                <article className="rounded-[1.7rem] border border-[var(--line)] bg-white/70 p-5">
                  <p className="text-[0.72rem] uppercase tracking-[0.3em] text-[var(--muted)]">Acesso</p>
                  <h2 className="mt-3 font-[var(--font-display)] text-3xl text-[var(--ink-strong)]">Tudo em um só lugar</h2>
                  <p className="mt-3 text-sm leading-7 text-[var(--muted)]">Entre, acompanhe seus dados e siga para as principais ações da plataforma com fluidez.</p>
                </article>
                <article className="rounded-[1.7rem] border border-[var(--line)] bg-[var(--ink-strong)] p-5 text-[var(--paper)]">
                  <p className="text-[0.72rem] uppercase tracking-[0.3em] text-[rgba(255,243,232,0.62)]">Experiencia</p>
                  <h2 className="mt-3 font-[var(--font-display)] text-3xl">Navegação sem ruído</h2>
                  <p className="mt-3 text-sm leading-7 text-[rgba(255,243,232,0.78)]">Sua área principal foi desenhada para facilitar rotina, consulta e acesso rápido ao que importa.</p>
                </article>
              </div>
            )}
          </div>
        </section>

        <section className="flex items-center justify-center p-5 md:p-8 lg:p-10">{children}</section>
      </div>
    </div>
  );
}
