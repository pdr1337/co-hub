import { useState } from "react"
import { Button, Card, Avatar } from "../../../components"
import { useNavigate } from "react-router-dom"
import { useAuth } from "../../../contexts/AuthContext"
import { deleteProfileRequest } from "../../../services/user"
import { getApiErrorMessage } from "../../../services/auth"

const DeleteUserProfile = () => {
    const navigate = useNavigate()
    const { user, logout } = useAuth()
    const [isLoading, setIsLoading] = useState(false)
    const [error, setError] = useState("")

    const handleCancel = () => {
        navigate("/profile")
    }

    const handleDelete = async () => {
        setError("")
        setIsLoading(true)
        try {
            await deleteProfileRequest()
            await logout()
            navigate("/")
        } catch (err) {
            setError(getApiErrorMessage(err, "Não foi possível excluir a conta."))
        } finally {
            setIsLoading(false)
        }
    }

    return (
        <div className="w-full flex justify-center">
            <Card className="flex flex-col gap-6 border border-[#f0c2c2] bg-[#fffaf5] p-8 shadow-[0_16px_44px_rgba(200,42,23,0.08)] w-full max-w-lg mx-auto">
                <div className="text-center">
                    <p className="text-[0.72rem] font-semibold uppercase tracking-[0.38em] text-[#d65a5a]">Zona de Perigo</p>
                    <h2 className="mt-3 font-[var(--font-display)] text-5xl leading-none text-[#8f2f2f]">Excluir Conta</h2>
                </div>

                <div className="flex flex-col items-center justify-center gap-4 mt-4">
                    <Avatar size="w-32 h-32" label={user?.nome?.substring(0, 2).toUpperCase() || ""} />
                    <span className="text-xl font-medium text-[var(--ink-strong)]">{user?.nome}</span>
                </div>

                <div className="text-center mt-2 mb-2">
                    <p className="text-[var(--ink-strong)] font-medium text-lg mb-2">
                        Você tem certeza que deseja excluir sua conta?
                    </p>
                    <p className="text-[var(--muted)] text-sm leading-6">
                        Essa ação é <strong>totalmente irreversível</strong> e todos os seus dados, reservas e configurações serão perdidos permanentemente.
                    </p>
                </div>

                {error && (
                    <div className="w-full rounded-[1.3rem] border border-[#d08a7a] bg-[#fff0eb] px-4 py-3 text-sm text-[#8f452f] mb-4">
                        {error}
                    </div>
                )}

                <div className="flex flex-col sm:flex-row w-full gap-4 mt-2 pt-6 border-t border-[#f0c2c2]">
                    <Button
                        text={"Cancelar"} 
                        className="bg-transparent border border-[var(--line-strong)] !text-[var(--ink-strong)] hover:bg-[var(--paper)] flex-1 text-center justify-center" 
                        onClick={handleCancel} 
                        disabled={isLoading}
                    />
                    <Button
                        text={isLoading ? "Excluindo..." : "Sim, excluir minha conta"} 
                        className="flex-1 text-center justify-center bg-red-800 hover:bg-red-900 text-white font-medium" 
                        onClick={() => void handleDelete()} 
                        disabled={isLoading}
                    />
                </div>
            </Card>
        </div>
    )
}
export default DeleteUserProfile
