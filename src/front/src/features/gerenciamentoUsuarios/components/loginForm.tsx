import { Link, useLocation, useNavigate } from "react-router-dom"
import { useState } from "react"
import { ArrowRight } from "lucide-react"
import { Button, Input } from "../../../components"
import AuthLayout from "../../../components/AuthLayout"
import { useAuth } from "../../../contexts/AuthContext"
import { getApiErrorMessage } from "../../../services/auth"
import { validateEmail } from "../../../utils/validation"

const LoginForm = () => {
    const { login } = useAuth()
    const navigate = useNavigate()
    const location = useLocation()
    const [email, setEmail] = useState("")
    const [senha, setSenha] = useState("")
    const [lembrar, setLembrar] = useState<boolean>(false)
    const [isLoading, setIsLoading] = useState(false)
    const [formError, setFormError] = useState("")

    const handleLogin = async () => {
        if (!email || !senha) {
            setFormError("Preencha email e senha.")
            return
        }

        if (!validateEmail(email)) {
            setFormError("Digite um email valido.")
            return
        }

        setFormError("")
        setIsLoading(true)

        try {
            await login({ email, senha })
            const redirectTo = (location.state as { from?: { pathname?: string } } | null)?.from?.pathname ?? "/home"
            navigate(redirectTo, { replace: true })
        } catch (error) {
            setFormError(getApiErrorMessage(error, "Nao foi possivel entrar agora."))
        } finally {
            setIsLoading(false)
        }
    }

    return (
        <AuthLayout
            eyebrow="Entrada"
            title="Entre no CO-Hub e continue de onde parou."
            description="Acesse sua conta para consultar seus dados, encontrar espaços e seguir com a sua rotina na plataforma."
        >
            <div className="w-full max-w-xl rounded-[2rem] border border-[var(--line)] bg-white/80 p-6 shadow-[0_22px_50px_rgba(64,42,23,0.08)] md:p-8">
                <div className="mb-8">
                    <p className="text-[0.72rem] font-semibold uppercase tracking-[0.38em] text-[var(--muted)]">Bem-vindo</p>
                    <h2 className="mt-3 font-[var(--font-display)] text-5xl leading-none text-[var(--ink-strong)]">Login</h2>
                    <p className="mt-4 max-w-md text-sm leading-7 text-[var(--muted)]">
                        Use seu email cadastrado para acessar sua área principal.
                    </p>
                </div>

                <div className="flex flex-col gap-4">
                    <Input
                        label="Email"
                        type="email"
                        placeholder="voce@cohub.com"
                        value={email}
                        onChange={(e) => setEmail(e.target.value)}
                    />
                    <Input
                        label="Senha"
                        type="password"
                        placeholder="Digite sua senha"
                        value={senha}
                        onChange={(e) => setSenha(e.target.value)}
                    />

                    <div className="flex flex-col gap-3 rounded-[1.5rem] border border-[var(--line)] bg-[rgba(247,241,232,0.72)] px-4 py-4 md:flex-row md:items-center md:justify-between">
                        <label htmlFor="lembrar" className="flex items-center gap-3 text-sm text-[var(--muted)]">
                            <input
                                type="checkbox"
                                name="lembrar"
                                id="lembrar"
                                checked={lembrar}
                                onChange={(e) => setLembrar(e.target.checked)}
                                className="h-4 w-4 rounded border-[var(--line-strong)] text-[var(--accent-deep)] focus:ring-[var(--accent)]"
                            />
                            <span>Lembrar acesso neste navegador</span>
                        </label>
                        <span className="text-xs uppercase tracking-[0.28em] text-[var(--accent-deep)]">
                            Acesso pessoal
                        </span>
                    </div>

                    {formError && (
                        <div className="rounded-[1.3rem] border border-[#d08a7a] bg-[#fff0eb] px-4 py-3 text-sm text-[#8f452f]">
                            {formError}
                        </div>
                    )}

                    <Button
                        text={isLoading ? "Entrando..." : "Entrar"}
                        className="mt-2 bg-[var(--ink-strong)] !text-white text-lg uppercase tracking-[0.18em] hover:-translate-y-0.5"
                        onClick={() => void handleLogin()}
                        disabled={isLoading}
                    />

                    <Link
                        to="/register"
                        className="group inline-flex items-center justify-center gap-2 pt-2 text-sm font-semibold text-[var(--accent-deep)]"
                    >
                        Criar conta nova
                        <ArrowRight size={16} className="transition group-hover:translate-x-0.5" />
                    </Link>
                </div>
            </div>
        </AuthLayout>
    )
}

export default LoginForm
