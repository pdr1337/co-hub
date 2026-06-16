import { Card, Avatar, Button } from "../../../components"
import { BadgeCheck, Fingerprint, Mail, Phone } from "lucide-react"
import { useAuth } from "../../../contexts/AuthContext"
import { useNavigate } from "react-router-dom"

const UserProfileView = () => {
    const { user } = useAuth()
    const navigate = useNavigate()

    if (!user) {
        return null
    }

    const initials = user.nome
        .split(" ")
        .slice(0, 2)
        .map((part) => part[0]?.toUpperCase() ?? "")
        .join("")

    return (
        <div className="grid gap-6 xl:grid-cols-[0.9fr_1.1fr]">
            <Card className="flex flex-col gap-6 border border-[var(--line)] bg-[linear-gradient(155deg,rgba(255,255,255,0.9),rgba(247,234,223,0.8))] p-8 shadow-[0_16px_44px_rgba(64,42,23,0.08)]">
                <div className="flex items-start justify-between gap-4">
                    <div>
                        <p className="text-[0.72rem] font-semibold uppercase tracking-[0.38em] text-[var(--muted)]">Perfil</p>
                        <h2 className="mt-3 font-[var(--font-display)] text-5xl leading-none text-[var(--ink-strong)]">Minha conta</h2>
                    </div>
                    <span className="rounded-full border border-[var(--line)] px-3 py-1 text-[0.68rem] uppercase tracking-[0.28em] text-[var(--accent-deep)]">
                        {user.tipo}
                    </span>
                </div>

                <div className="flex flex-col items-center gap-5 rounded-[1.8rem] border border-[var(--line)] bg-white/72 px-6 py-8 text-center">
                    <Avatar size="w-32 h-32" label={initials} />
                    <div>
                        <h3 className="font-[var(--font-display)] text-4xl text-[var(--ink-strong)]">{user.nome}</h3>
                        <p className="mt-2 text-sm uppercase tracking-[0.25em] text-[var(--muted)]">Dados da conta</p>
                    </div>
                </div>

                <p className="text-sm leading-7 text-[var(--muted)]">
                    Aqui você consulta as informações principais da sua conta e acompanha seus dados sempre que precisar.
                </p>
            </Card>

            <Card className="border border-[var(--line)] bg-white/82 p-8 shadow-[0_16px_44px_rgba(64,42,23,0.08)]">
                <div className="grid gap-4 md:grid-cols-2">
                    {[
                        { label: "Email", value: user.email, icon: Mail },
                        { label: "Telefone", value: user.telefone, icon: Phone },
                        { label: "Tipo de usuario", value: user.tipo, icon: BadgeCheck },
                        { label: "Documento", value: user.documento, icon: Fingerprint },
                    ].map((item) => {
                        const Icon = item.icon
                        return (
                            <article key={item.label} className="rounded-[1.6rem] border border-[var(--line)] bg-[rgba(247,241,232,0.68)] p-5">
                                <div className="flex h-11 w-11 items-center justify-center rounded-full bg-white text-[var(--accent-deep)]">
                                    <Icon size={18} />
                                </div>
                                <p className="mt-4 text-[0.72rem] font-semibold uppercase tracking-[0.32em] text-[var(--muted)]">{item.label}</p>
                                <p className="mt-3 break-words font-medium text-[var(--ink-strong)]">{item.value}</p>
                            </article>
                        )
                    })}
                </div>

                <div className="mt-6 rounded-[1.6rem] border border-[var(--line)] bg-[var(--ink-strong)] p-5 text-[var(--paper)]">
                    <p className="text-[0.72rem] uppercase tracking-[0.32em] text-[rgba(255,243,232,0.58)]">Conta</p>
                    <h3 className="mt-3 font-[var(--font-display)] text-3xl">Sua base dentro do CO-Hub.</h3>
                    <p className="mt-3 text-sm leading-7 text-[rgba(255,243,232,0.78)]">
                        Use esta área para revisar seus dados e manter sua presença na plataforma sempre organizada.
                    </p>
                </div>

                <div className="mt-6 flex flex-col gap-4 sm:flex-row">
                    <Button
                        text="Editar Perfil"
                        className="flex-1 text-center justify-center bg-[var(--accent-deep)] hover:bg-[var(--accent)] text-white"
                        onClick={() => navigate("/profile/edit")}
                    />
                    <Button
                        text="Excluir Conta"
                        className="flex-1 text-center justify-center bg-red-800 hover:bg-red-900 text-white"
                        onClick={() => navigate("/profile/delete")}
                    />
                </div>
            </Card>
        </div>
    )
}
export default UserProfileView
