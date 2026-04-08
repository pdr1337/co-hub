import { useState } from "react"
import { Button, Card, Avatar } from "../../../components"
import { Search, Pencil, Trash2 } from "lucide-react"
import { useNavigate } from "react-router-dom"
import testRooms from "../data/testResources.json"

const ResourcesView = () => {
    const navigate = useNavigate()
    const [searchTerm, setSearchTerm] = useState("")

    const handleCreateRoom = () => {
        navigate("/create-room")
    }

    const handleEdit = (id: number) => {
        navigate(`/resources/edit/${id}`)
    }

    const handleDelete = (id: number) => {

    }


    const filteredRooms = testRooms.filter(room =>
        room.nome.toLowerCase().includes(searchTerm.toLowerCase()) ||
        room.tipo.toLowerCase().includes(searchTerm.toLowerCase())
    )

    return (
        <div className="w-full">
            <Card className="flex flex-col gap-10 p-10 items-center w-full max-w-5xl shadow-md rounded-[20px] mx-auto">
                <div className="flex flex-col md:flex-row w-full items-start gap-8 md:gap-16">
                    <div className="flex justify-center shrink-0 w-full md:w-auto md:pt-4">
                        <Avatar size="w-32 h-32 md:w-48 md:h-48" />
                    </div>

                    <div className="flex flex-col w-full gap-6 flex-1">
                        <div className="flex justify-end w-full">
                            <div className="relative w-full">
                                <input
                                    type="text"
                                    placeholder="Pesquisar Salas"
                                    className="w-full bg-[#E5E5E5] text-gray-700 rounded-full py-2 px-6 pr-12 focus:outline-none placeholder-gray-500"
                                    value={searchTerm}
                                    onChange={(e) => setSearchTerm(e.target.value)}
                                />
                                <div className="absolute right-4 top-1/2 -translate-y-1/2 text-black font-bold">
                                    <Search size={20} strokeWidth={3} />
                                </div>
                            </div>
                        </div>

                        <div className="w-full overflow-hidden border border-gray-300 rounded-sm">
                            <table className="w-full min-w-[400px] border-collapse bg-[#F3F3F3]">
                                <thead>
                                    <tr className="border-b border-gray-300">
                                        <th className="py-3 px-4 text-left font-bold text-sm text-black border-r border-gray-300 w-1/3">Nome</th>
                                        <th className="py-3 px-4 text-center font-bold text-sm text-black border-r border-gray-300 w-1/3">Tipo</th>
                                        <th className="py-3 px-4 text-center font-bold text-sm text-black w-1/3">Ações</th>
                                    </tr>
                                </thead>
                                <tbody>
                                    {filteredRooms.map((room) => (
                                        <tr key={room.id} className="border-b border-gray-300 last:border-0 hover:bg-[#e8e8e8] transition-colors">
                                            <td className="py-4 px-4 text-sm text-black border-r border-gray-300">
                                                {room.nome}
                                            </td>
                                            <td className="py-4 px-4 text-sm text-black text-center border-r border-gray-300">
                                                {room.tipo}
                                            </td>
                                            <td className="py-4 px-4">
                                                <div className="flex justify-center items-center gap-5 text-black">
                                                    <button onClick={() => handleEdit(room.id)} className="hover:opacity-70 transition-opacity" title="Editar">
                                                        <Pencil size={24} strokeWidth={2.5} />
                                                    </button>
                                                    <button onClick={() => handleDelete(room.id)} className="hover:opacity-70 transition-opacity" title="Excluir">
                                                        <Trash2 size={24} strokeWidth={2.5} />
                                                    </button>
                                                </div>
                                            </td>
                                        </tr>
                                    ))}
                                    {filteredRooms.length === 0 && (
                                        <tr>
                                            <td colSpan={3} className="py-8 text-center text-gray-500">
                                                Nenhuma sala encontrada.
                                            </td>
                                        </tr>
                                    )}
                                </tbody>
                            </table>
                        </div>
                    </div>
                </div>

                <div className="mt-2 flex justify-center w-full">
                    <Button
                        text={"Cadastrar Nova Sala"}
                        className="bg-[#C88B6E] hover:bg-[#b0785c] text-black font-bold py-3 px-10 rounded-full shadow-md text-sm md:text-base"
                        onClick={handleCreateRoom}
                    />
                </div>
            </Card>
        </div>
    )
}

export default ResourcesView
