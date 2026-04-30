import { useState } from "react"
import { Link } from "react-router-dom"
import { ArrowLeft } from "lucide-react"
import { Button, Input } from "../../../components"
import AuthLayout from "../../../components/AuthLayout"
import passwordMatch from "../../../utils/passwordMatch"
import { validateEmail } from "../../../utils/validation"

interface StepOneProps {
    setStep: (step: number) => void
    formData: {
        nome: string
        email: string
        senha: string
        confirmarSenha: string
    }
    setFormData: (formData: Partial<StepOneProps["formData"]>) => void
}

const RegisterFormStepOne: React.FC<StepOneProps> = ({ setStep, formData, setFormData }) => {
    const { nome, email, senha, confirmarSenha } = formData
    const [error, setError] = useState<boolean>(false)
    const [errorEmail, setErrorEmail] = useState<boolean>(false)
    const [genericError, setGenericError] = useState("")

    const handleContinue = () => {
        if (!passwordMatch(senha, confirmarSenha)) {
            setError(true)
            setGenericError("As senhas precisam ser iguais.")
            return
        }
        if (!validateEmail(email)) {
            setErrorEmail(true)
            setGenericError("Digite um email valido.")
            return
        }
        if (nome === "" || email === "" || senha === "" || confirmarSenha === "") {
            setError(true)
            setErrorEmail(true)
            setGenericError("Preencha todos os campos antes de continuar.")
            return
        }
        setGenericError("")
        setStep(2)
    }
    return (
        <AuthLayout
            eyebrow="Cadastro"
            title="Comece pela identidade da sua conta."
            description="Primeiro reunimos seus dados principais. Em seguida, você completa o perfil para entrar na plataforma com tudo pronto."
        >
            <div className="w-full max-w-xl rounded-[2rem] border border-[var(--line)] bg-white/82 p-6 shadow-[0_22px_50px_rgba(64,42,23,0.08)] md:p-8">
                <div className="mb-8 flex items-start justify-between gap-4">
                    <div>
                        <p className="text-[0.72rem] font-semibold uppercase tracking-[0.38em] text-[var(--muted)]">Etapa 1 de 2</p>
                        <h2 className="mt-3 font-[var(--font-display)] text-5xl leading-none text-[var(--ink-strong)]">Sua entrada</h2>
                    </div>
                    <div className="rounded-full border border-[var(--line)] px-3 py-1 text-[0.68rem] uppercase tracking-[0.28em] text-[var(--accent-deep)]">
                        Conta
                    </div>
                </div>

                <div className="flex flex-col gap-4">
                    <Input label="Nome completo" type="text" placeholder="Digite seu nome" value={nome} onChange={(e) => setFormData({ nome: e.target.value })} />
                    <Input label="Email" type="email" placeholder="voce@cohub.com" value={email} onChange={(e) => setFormData({ email: e.target.value })} error={errorEmail} errorMessage="Email mal formatado." />
                    <Input label="Senha" type="password" placeholder="Crie uma senha forte" value={senha} onChange={(e) => setFormData({ senha: e.target.value })} error={error} />
                    <Input label="Confirmar senha" type="password" placeholder="Repita a senha" value={confirmarSenha} onChange={(e) => setFormData({ confirmarSenha: e.target.value })} error={error} errorMessage="As senhas não coincidem" />

                    {genericError && (
                        <div className="rounded-[1.3rem] border border-[#d08a7a] bg-[#fff0eb] px-4 py-3 text-sm text-[#8f452f]">
                            {genericError}
                        </div>
                    )}

                    <Button text={"Continuar"} className="mt-2 bg-[var(--ink-strong)] !text-white text-lg uppercase tracking-[0.18em] hover:-translate-y-0.5" onClick={handleContinue} />

                    <Link to="/login" className="inline-flex items-center justify-center gap-2 pt-2 text-sm font-semibold text-[var(--accent-deep)]">
                        <ArrowLeft size={16} />
                        Ja tenho conta
                    </Link>
                </div>
            </div>
        </AuthLayout>
    )
}

export default RegisterFormStepOne
