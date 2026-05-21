import { useEffect, useMemo, useState } from "react"
import { Button, Card, Avatar } from "../../../components"
import { Search, Pencil, Trash2 } from "lucide-react"
import { useLocation, useNavigate } from "react-router-dom"
import { useAuth } from "../../../contexts/AuthContext"
import { getApiErrorMessage } from "../../../services/auth"
import { deleteRoomRequest, listRoomsRequest } from "../../../services/rooms"
import type { Room } from "../../../types/room"

const ResourcesView = () => {
    const { user } = useAuth()
    const location = useLocation()
    const navigate = useNavigate()
    const [searchTerm, setSearchTerm] = useState("")
    const [rooms, setRooms] = useState<Room[]>([])
    const [isLoading, setIsLoading] = useState(true)
    const [feedbackMessage, setFeedbackMessage] = useState<string>(() => {
        const state = location.state as { feedbackMessage?: string } | null
        return state?.feedbackMessage ?? ""
    })
    const [errorMessage, setErrorMessage] = useState("")
    const [isDeleting, setIsDeleting] = useState(false)
    const [isDeleteModalOpen, setIsDeleteModalOpen] = useState(false)
    const [roomToDelete, setRoomToDelete] = useState<{ id: string, nome: string } | null>(null)

    useEffect(() => {
        const loadRooms = async () => {
            try {
                const response = await listRoomsRequest()
                setRooms(response)
            } catch (error) {
                setErrorMessage(getApiErrorMessage(error, "Nao foi possivel carregar as salas."))
            } finally {
                setIsLoading(false)
            }
        }

        void loadRooms()
    }, [])

    const handleCreateRoom = () => {
        navigate("/create-room")
    }

    const handleEdit = (id: string) => {
        navigate(`/resources/edit/${id}`)
    }

    const handleDelete = (id: string, nome: string) => {
        setFeedbackMessage("")
        setErrorMessage("")
        setRoomToDelete({ id, nome })
        setIsDeleteModalOpen(true)
    }

    const confirmDelete = async () => {
        if (!roomToDelete) {
            return
        }

        setIsDeleting(true)

        try {
            const response = await deleteRoomRequest(roomToDelete.id)
            setRooms((currentRooms) => currentRooms.filter((room) => room.id !== roomToDelete.id))
            setFeedbackMessage(response.message)
            setIsDeleteModalOpen(false)
            setRoomToDelete(null)
        } catch (error) {
            setErrorMessage(getApiErrorMessage(error, "Nao foi possivel excluir a sala."))
        } finally {
            setIsDeleting(false)
        }
    }

    const cancelDelete = () => {
        setIsDeleteModalOpen(false)
        setRoomToDelete(null)
    }

    const canManageRooms = user?.tipo === "Dono"

    const visibleRooms = useMemo(() => {
        if (canManageRooms && user) {
            return rooms.filter((room) => room.donoId === user.id)
        }

        return rooms
    }, [canManageRooms, rooms, user])

    const filteredRooms = visibleRooms.filter(room =>
        room.nome.toLowerCase().includes(searchTerm.toLowerCase()) ||
        room.tipo.toLowerCase().includes(searchTerm.toLowerCase()) ||
        room.cidade.toLowerCase().includes(searchTerm.toLowerCase())
    )

    const emptyMessage = canManageRooms
        ? "Voce ainda nao cadastrou salas."
        : "Nenhuma sala encontrada."

    return (
        <div className="w-full">
            <Card className="flex flex-col gap-10 p-10 items-center w-full max-w-5xl shadow-md rounded-[20px] mx-auto">
                <div className="flex flex-col md:flex-row w-full items-start gap-8 md:gap-16">
                    <div className="flex justify-center shrink-0 w-full md:w-auto md:pt-4">
                        <Avatar size="w-32 h-32 md:w-48 md:h-48" />
                    </div>

                    <div className="flex flex-col w-full gap-6 flex-1">
                        {feedbackMessage && (
                            <div className="rounded-[1.2rem] border border-[#a9c7aa] bg-[#eef8ef] px-4 py-3 text-sm text-[#355b37]">
                                {feedbackMessage}
                            </div>
                        )}

                        {errorMessage && (
                            <div className="rounded-[1.2rem] border border-[#d08a7a] bg-[#fff0eb] px-4 py-3 text-sm text-[#8f452f]">
                                {errorMessage}
                            </div>
                        )}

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
                                        <th className="py-3 px-4 text-center font-bold text-sm text-black w-1/3">Acoes</th>
                                    </tr>
                                </thead>
                                <tbody>
                                    {isLoading && (
                                        <tr>
                                            <td colSpan={3} className="py-8 text-center text-gray-500">
                                                Carregando salas...
                                            </td>
                                        </tr>
                                    )}
                                    {filteredRooms.map((room) => (
                                        <tr key={room.id} className="border-b border-gray-300 last:border-0 hover:bg-[#e8e8e8] transition-colors">
                                            <td className="py-4 px-4 text-sm text-black border-r border-gray-300">
                                                {room.nome}
                                            </td>
                                            <td className="py-4 px-4 text-sm text-black text-center border-r border-gray-300">
                                                {room.tipo}
                                            </td>
                                            <td className="py-4 px-4">
                                                {canManageRooms ? (
                                                    <div className="flex justify-center items-center gap-5 text-black">
                                                        <button onClick={() => handleEdit(room.id)} className="hover:opacity-70 transition-opacity" title="Editar">
                                                            <Pencil size={24} strokeWidth={2.5} />
                                                        </button>
                                                        <button onClick={() => handleDelete(room.id, room.nome)} className="hover:opacity-70 transition-opacity" title="Excluir">
                                                            <Trash2 size={24} strokeWidth={2.5} />
                                                        </button>
                                                    </div>
                                                ) : (
                                                    <div className="flex justify-center">
                                                        <button
                                                            onClick={() => navigate(`/room/${room.id}`)}
                                                            className="rounded-full border border-[#D38E6B] px-4 py-2 text-xs font-semibold uppercase tracking-[0.2em] text-[#8c583d] transition hover:bg-[#fff8f4]"
                                                        >
                                                            Ver sala
                                                        </button>
                                                    </div>
                                                )}
                                            </td>
                                        </tr>
                                    ))}
                                    {!isLoading && filteredRooms.length === 0 && (
                                        <tr>
                                            <td colSpan={3} className="py-8 text-center text-gray-500">
                                                {emptyMessage}
                                            </td>
                                        </tr>
                                    )}
                                </tbody>
                            </table>
                        </div>
                    </div>
                </div>

                {canManageRooms && (
                    <div className="mt-2 flex justify-center w-full">
                        <Button
                            text={"Cadastrar Nova Sala"}
                            className="bg-[#C88B6E] hover:bg-[#b0785c] text-black font-bold py-3 px-10 rounded-full shadow-md text-sm md:text-base"
                            onClick={handleCreateRoom}
                        />
                    </div>
                )}
            </Card>
            {isDeleteModalOpen && roomToDelete && (
                <div className="fixed inset-0 bg-black/40 flex justify-center items-center z-50 px-4">
                    <Card className="flex flex-col gap-6 p-10 w-full max-w-[500px]" bgColor="bg-[#EAEAEA]" shadow="shadow-2xl">
                        <h2 className="text-[26px] font-bold text-center text-black">Confirmacao de Exclusao</h2>
                        <p className="text-black text-center mt-2 px-2 text-[15px]">
                            Voce tem certeza de que deseja excluir a {roomToDelete.nome}?<br />Essa acao e irreversivel.
                        </p>
                        <div className="flex justify-center gap-6 mt-4">
                            <Button text={isDeleting ? "Excluindo..." : "Confirmar"} width="w-[150px]" className="text-base py-2 shadow-sm" bgColor="bg-[#D38E6B]" onClick={() => void confirmDelete()} disabled={isDeleting} />
                            <Button text="Cancelar" width="w-[150px]" className="text-base py-2 shadow-sm" bgColor="bg-[#C17A5D]" onClick={cancelDelete} disabled={isDeleting} />
                        </div>
                    </Card>
                </div>
            )}
        </div>
    )
}

export default ResourcesView
