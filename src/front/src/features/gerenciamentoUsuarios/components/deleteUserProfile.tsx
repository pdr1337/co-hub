import { Button, Card, Avatar } from "../../../components"
import { useNavigate } from "react-router-dom"
import testUser from "../data/testUser.json"

const DeleteUserProfile = () => {
    const navigate = useNavigate()
    const userData = testUser

    const handleCancel = () => {
        navigate("/profile")
    }

    const handleDelete = () => {
        // Lógica de exclusão aqui futuramente
        navigate("/")
    }

    return (
        <div>
            <Card className="flex flex-col gap-6 p-10 items-center w-full max-w-lg mx-auto">
                <div className="w-full">
                    <h2 className="font-bold text-3xl text-center mb-6">Confirmar Exclusão</h2>
                </div>

                <div className="flex flex-col items-center justify-center gap-4 mb-2">
                    <Avatar size="w-32 h-32" />
                    <span className="text-xl font-medium">{userData.nome}</span>
                </div>

                <div className="text-center mb-6">
                    <p className="text-[#333333] text-base">
                        Você deseja excluir sua conta? Essa ação é irreversível
                    </p>
                </div>

                <div className="flex flex-row w-full gap-8 mt-4 justify-center px-4">
                    <Button
                        text={"Cancelar"} className="bg-gray-400 hover:bg-gray-500 flex-1 max-w-[200px]" onClick={handleCancel}
                    />
                    <Button
                        text={"Excluir"} className="flex-1 max-w-[200px]" onClick={handleDelete}
                    />
                </div>
            </Card>
        </div>
    )
}
export default DeleteUserProfile
