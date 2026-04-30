import { Link } from "react-router-dom"
import { ArrowLeft } from "lucide-react"
import { Button, Input, Select } from "../../../components"
import AuthLayout from "../../../components/AuthLayout"
import { maskCPFCNPJ, maskPhone } from "../../../utils/masks"

interface StepTwoProps {
    formData: {
        telefone: string
        tipo: string
        doc: string
    }
    setFormData: (formData: Partial<StepTwoProps["formData"]>) => void
    handleRegister: () => void
    setStep: (step: number) => void
    isLoading: boolean
    submitError: string
}


const RegisterFormStepTwo: React.FC<StepTwoProps> = ({ formData, setFormData, handleRegister, setStep, isLoading, submitError }) => {
    const { telefone, tipo, doc } = formData
    const opcoes = [{ key: "cliente", value: "Cliente" }, { key: "dono", value: "Dono" }]

    return (
        <AuthLayout
            eyebrow="Cadastro"
            title="Agora defina como voce usa a plataforma."
            description="Essas informações ajudam a personalizar sua experiência e organizar melhor os próximos passos dentro do CO-Hub."
        >
            <div className="w-full max-w-xl rounded-[2rem] border border-[var(--line)] bg-white/82 p-6 shadow-[0_22px_50px_rgba(64,42,23,0.08)] md:p-8">
                <div className="mb-8 flex items-start justify-between gap-4">
                    <div>
                        <p className="text-[0.72rem] font-semibold uppercase tracking-[0.38em] text-[var(--muted)]">Etapa 2 de 2</p>
                        <h2 className="mt-3 font-[var(--font-display)] text-5xl leading-none text-[var(--ink-strong)]">Perfil</h2>
                    </div>
                    <div className="rounded-full border border-[var(--line)] px-3 py-1 text-[0.68rem] uppercase tracking-[0.28em] text-[var(--accent-deep)]">
                        Quase pronto
                    </div>
                </div>

                <div className="flex flex-col gap-4">
                    <Input label="Telefone" type="tel" placeholder="(31) 99999-9999" value={telefone} onChange={(e) => { setFormData({ telefone: maskPhone(e.target.value) }) }} />
                    <Select label="Tipo de usuario" options={opcoes} value={tipo} onChange={(value) => setFormData({ tipo: value })} />
                    <Input label="Documento" type="text" placeholder="CPF ou CNPJ" value={doc} onChange={(e) => { setFormData({ doc: maskCPFCNPJ(e.target.value) }) }} />

                    {submitError && (
                        <div className="rounded-[1.3rem] border border-[#d08a7a] bg-[#fff0eb] px-4 py-3 text-sm text-[#8f452f]">
                            {submitError}
                        </div>
                    )}

                    <div className="grid gap-3 md:grid-cols-2">
                        <Button
                            text={"Voltar"}
                            className="bg-[rgba(247,241,232,0.92)] text-[var(--ink-strong)] text-lg uppercase tracking-[0.18em] hover:-translate-y-0.5"
                            onClick={() => setStep(1)}
                        />
                        <Button
                            text={isLoading ? "Criando..." : "Finalizar"}
                            className="bg-[var(--ink-strong)] !text-white text-lg uppercase tracking-[0.18em] hover:-translate-y-0.5"
                            onClick={() => void handleRegister()}
                            disabled={isLoading}
                        />
                    </div>

                    <Link to="/login" className="inline-flex items-center justify-center gap-2 pt-2 text-sm font-semibold text-[var(--accent-deep)]">
                        <ArrowLeft size={16} />
                        Voltar ao login
                    </Link>
                </div>
            </div>
        </AuthLayout>
    )
}

export default RegisterFormStepTwo
