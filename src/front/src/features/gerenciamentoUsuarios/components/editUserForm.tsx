import { useState, useEffect } from "react"
import { Button, Card, Input, Select, Avatar } from "../../../components"
import { useNavigate } from "react-router-dom"
import { useAuth } from "../../../contexts/AuthContext"
import { updateProfileRequest } from "../../../services/user"
import { getApiErrorMessage } from "../../../services/auth"
import { maskCPFCNPJ, maskPhone } from "../../../utils/masks"

const EditUserForm = () => {
    const navigate = useNavigate()
    const { user, refreshUser } = useAuth()
    
    const [formData, setFormData] = useState({
        nome: user?.nome ?? "",
        email: user?.email ?? "",
        telefone: user?.telefone ? maskPhone(user.telefone) : "",
        tipo: user?.tipo ?? "",
        doc: user?.documento ? maskCPFCNPJ(user.documento) : ""
    })
    
    useEffect(() => {
        if (user) {
            setFormData({
                nome: user.nome,
                email: user.email,
                telefone: maskPhone(user.telefone),
                tipo: user.tipo,
                doc: maskCPFCNPJ(user.documento)
            })
        }
    }, [user])

    const { nome, email, telefone, tipo, doc } = formData
    const [isLoading, setIsLoading] = useState(false)
    const [formError, setFormError] = useState("")

    const opcoesTipo = [
        { key: "Cliente", value: "Cliente" },
        { key: "Dono", value: "Dono de Coworking" }
    ]

    const handleSave = async () => {
        setFormError("")
        setIsLoading(true)
        try {
            await updateProfileRequest({ nome, telefone, documento: doc, email, tipo })
            await refreshUser()
            navigate("/profile")
        } catch (error) {
            setFormError(getApiErrorMessage(error, "Não foi possível atualizar o perfil."))
        } finally {
            setIsLoading(false)
        }
    }

    const handleCancel = () => {
        navigate("/profile")
    }
    return (
        <div className="w-full flex justify-center">
            <Card className="flex flex-col gap-8 border border-[var(--line)] bg-white/82 p-8 shadow-[0_16px_44px_rgba(64,42,23,0.08)] w-full max-w-2xl">
                <div>
                    <p className="text-[0.72rem] font-semibold uppercase tracking-[0.38em] text-[var(--muted)]">Configurações</p>
                    <h2 className="mt-3 font-[var(--font-display)] text-5xl leading-none text-[var(--ink-strong)]">Editar Perfil</h2>
                    <p className="mt-2 text-sm leading-7 text-[var(--muted)]">
                        Atualize as informações do seu perfil.
                    </p>
                </div>

                <div className="flex flex-col md:flex-row w-full gap-8 items-start">
                    <div className="flex flex-col items-center gap-5 rounded-[1.8rem] border border-[var(--line)] bg-[linear-gradient(155deg,rgba(255,255,255,0.9),rgba(247,234,223,0.8))] p-6 shadow-sm shrink-0">
                        <Avatar size="w-32 h-32" label={user?.nome?.substring(0, 2).toUpperCase() || ""} />
                        <span className="rounded-full border border-[var(--line)] px-3 py-1 text-[0.68rem] uppercase tracking-[0.28em] text-[var(--accent-deep)] bg-white/50">
                            {user?.tipo}
                        </span>
                    </div>

                    <div className="flex flex-col gap-4 text-[var(--ink-strong)] flex-1 w-full">
                        <Input
                            label="Nome"
                            type="text"
                            placeholder="Digite seu nome"
                            value={nome}
                            onChange={(e) => setFormData({ ...formData, nome: e.target.value })}
                        />

                        <Input
                            label="Email"
                            type="email"
                            placeholder="Digite seu email"
                            value={email}
                            onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                        />

                        <Input
                            label="Telefone"
                            type="tel"
                            placeholder="Digite seu telefone"
                            value={telefone}
                            onChange={(e) => setFormData({ ...formData, telefone: maskPhone(e.target.value) })}
                        />

                        <Select
                            label="Tipo de usuário"
                            options={opcoesTipo}
                            value={tipo}
                            onChange={(value) => setFormData({ ...formData, tipo: value })}
                        />

                        <Input
                            label="Documento"
                            type="text"
                            placeholder="Digite seu CPF/CNPJ"
                            value={doc}
                            onChange={(e) => setFormData({ ...formData, doc: maskCPFCNPJ(e.target.value) })}
                        />
                    </div>
                </div>

                {formError && (
                    <div className="w-full rounded-[1.3rem] border border-[#d08a7a] bg-[#fff0eb] px-4 py-3 text-sm text-[#8f452f]">
                        {formError}
                    </div>
                )}

                <div className="flex flex-col sm:flex-row w-full gap-4 mt-6 pt-6 border-t border-[var(--line)]">
                    <Button
                        text={"Cancelar"}
                        className="bg-transparent border border-[var(--line-strong)] !text-[var(--ink-strong)] hover:bg-[var(--paper)] flex-1 text-center justify-center"
                        onClick={handleCancel}
                    />
                    <Button
                        text={isLoading ? "Salvando..." : "Salvar Alterações"}
                        className="flex-1 bg-[var(--ink-strong)] hover:bg-[#1a1a1a] !text-white text-center justify-center"
                        onClick={() => void handleSave()}
                        disabled={isLoading}
                    />
                </div>
            </Card>
        </div>
    )
}
export default EditUserForm
