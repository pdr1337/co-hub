import { Button, Card, Avatar } from "../../../components"
import { useNavigate } from "react-router-dom"
import testUser from "../data/testUser.json"

const UserProfileView = () => {
    const navigate = useNavigate()
    const userData = testUser
    const handleEdit = () => {
        navigate("/profile/edit")
    }
    const handleDelete = () => {
        navigate("/profile/delete")
    }
    return (
        <div>
            <Card className="flex flex-col gap-6 p-10 items-center w-full max-w-2xl">
                <div className="w-full">
                    <h2 className="font-bold text-3xl text-center mb-2">Meu Perfil</h2>
                </div>

                <div className="flex flex-row w-full gap-8 items-center justify-center">
                    <div className="flex justify-center shrink-0">
                        <Avatar size="w-40 h-40" />
                    </div>

                    <div className="flex flex-col gap-4 text-[#333333] flex-1">
                        <div>
                            <span className="font-bold text-sm block">Nome:</span>
                            <span className="text-base">{userData.nome}</span>
                        </div>
                        <div>
                            <span className="font-bold text-sm block">Email:</span>
                            <span className="text-base">{userData.email}</span>
                        </div>
                        <div>
                            <span className="font-bold text-sm block">Telefone:</span>
                            <span className="text-base">{userData.telefone}</span>
                        </div>
                        <div>
                            <span className="font-bold text-sm block">Tipo de usuário:</span>
                            <span className="text-base">{userData.tipo}</span>
                        </div>
                        <div>
                            <span className="font-bold text-sm block">Documento:</span>
                            <span className="text-base">{userData.doc}</span>
                        </div>
                    </div>
                </div>

                <div className="flex flex-row w-full gap-3 mt-4">
                    <Button
                        text={"Excluir"} className="bg-gray-400 hover:bg-gray-500 flex-1" onClick={handleDelete}
                    />
                    <Button
                        text={"Editar"} className="flex-1" onClick={handleEdit}
                    />
                </div>
            </Card>
        </div>
    )
}
export default UserProfileView
