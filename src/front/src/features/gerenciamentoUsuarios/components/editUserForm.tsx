import { useState } from "react"
import { Button, Card, Input, Select, Avatar } from "../../../components"
import { useNavigate } from "react-router-dom"
import testUser from "../data/testUser.json"

const EditUserForm = () => {
    const navigate = useNavigate()
    const [formData, setFormData] = useState(testUser)
    const { nome, email, telefone, tipo, doc } = formData
    const opcoesTipo = [
        { key: "cliente", value: "Cliente" },
        { key: "dono", value: "Dono de Coworking" }
    ]
    const handleSave = () => {
        console.log("Dados salvos e enviados:", formData)
        navigate("/profile")
    }
    const handleCancel = () => {
        navigate("/profile")
    }
    return (
        <div>
            <Card className="flex flex-col gap-6 p-10 items-center w-full max-w-2xl">
                <div className="w-full">
                    <h2 className="font-bold text-3xl text-center mb-2">Editar Perfil</h2>
                </div>

                <div className="flex flex-row w-full gap-8 items-center justify-center">
                    <div className="flex justify-center shrink-0">
                        <Avatar size="w-40 h-40" />
                    </div>

                    <div className="flex flex-col gap-4 text-[#333333] flex-1">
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
                            onChange={(e) => setFormData({ ...formData, telefone: e.target.value })}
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
                            onChange={(e) => setFormData({ ...formData, doc: (e.target.value) })}
                        />
                    </div>
                </div>

                <div className="flex flex-row w-full gap-3 mt-4">
                    <Button
                        text={"Cancelar"}
                        className="bg-red-500 hover:bg-red-600 flex-1"
                        onClick={handleCancel}
                    />
                    <Button
                        text={"Salvar"}
                        className="flex-1"
                        onClick={handleSave}
                    />
                </div>
            </Card>
        </div>
    )
}
export default EditUserForm
