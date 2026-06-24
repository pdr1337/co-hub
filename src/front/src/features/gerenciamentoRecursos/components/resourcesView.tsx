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
        <div className="w-full flex flex-col gap-6">
            {/* Header: Title + Actions */}
            <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-4">
                <div>
                    <h2 className="text-2xl font-bold text-[var(--ink-strong)]">
                        {canManageRooms ? "Salas cadastradas" : "Salas disponíveis"}
                    </h2>
                    <p className="text-sm text-[var(--muted)]">
                        Gerencie e visualize as salas do portal Co-Hub.
                    </p>
                </div>
                
                <div className="flex flex-col sm:flex-row gap-3 w-full md:w-auto">
                    {/* Search Bar */}
                    <div className="relative w-full sm:w-64">
                        <input
                            type="text"
                            placeholder="Pesquisar Salas..."
                            className="w-full bg-[var(--paper)] border border-[var(--line)] text-[var(--ink)] rounded-lg py-2.5 px-4 pr-10 focus:outline-none focus:border-[var(--accent)] focus:ring-1 focus:ring-[var(--accent)] transition-all text-sm shadow-sm"
                            value={searchTerm}
                            onChange={(e) => setSearchTerm(e.target.value)}
                        />
                        <div className="absolute right-3 top-1/2 -translate-y-1/2 text-[var(--muted)]">
                            <Search size={16} strokeWidth={2} />
                        </div>
                    </div>
                    {/* Primary Button */}
                    {canManageRooms && (
                        <button
                            onClick={handleCreateRoom}
                            className="bg-[var(--accent)] hover:bg-[var(--accent-deep)] text-white font-medium py-2.5 px-5 rounded-lg shadow-sm transition-colors text-sm whitespace-nowrap"
                        >
                            Cadastrar Nova Sala
                        </button>
                    )}
                </div>
            </div>

            {/* Feedback Messages */}
            {feedbackMessage && (
                <div className="rounded-lg border border-green-200 bg-green-50 px-4 py-3 text-sm text-green-700">
                    {feedbackMessage}
                </div>
            )}
            {errorMessage && (
                <div className="rounded-lg border border-red-200 bg-red-50 px-4 py-3 text-sm text-red-700">
                    {errorMessage}
                </div>
            )}

            {/* Table Card */}
            <div className="w-full bg-[var(--paper)] border border-[var(--line)] rounded-xl shadow-sm overflow-hidden">
                <div className="overflow-x-auto">
                    <table className="w-full min-w-[600px] text-left border-collapse">
                        <thead>
                            <tr className="border-b border-[var(--line)] bg-[var(--bg)]">
                                <th className="py-3 px-6 font-semibold text-xs uppercase tracking-wider text-[var(--muted)] w-2/5">Nome da Sala</th>
                                <th className="py-3 px-6 font-semibold text-xs uppercase tracking-wider text-[var(--muted)] w-2/5 text-center">Tipo</th>
                                <th className="py-3 px-6 font-semibold text-xs uppercase tracking-wider text-[var(--muted)] w-1/5 text-center">Ações</th>
                            </tr>
                        </thead>
                        <tbody className="divide-y divide-[var(--line)]">
                            {isLoading && (
                                <tr>
                                    <td colSpan={3} className="py-8 text-center text-sm text-[var(--muted)]">
                                        Carregando salas...
                                    </td>
                                </tr>
                            )}
                            {filteredRooms.map((room) => (
                                <tr key={room.id} className="hover:bg-[var(--bg)] transition-colors">
                                    <td className="py-4 px-6 text-sm font-medium text-[var(--ink-strong)]">
                                        {room.nome}
                                    </td>
                                    <td className="py-4 px-6 text-sm text-[var(--muted)] text-center">
                                        <span className="inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium bg-[var(--line)] text-[var(--ink-strong)]">
                                            {room.tipo}
                                        </span>
                                    </td>
                                    <td className="py-4 px-6">
                                        {canManageRooms ? (
                                            <div className="flex justify-center items-center gap-2">
                                                <button onClick={() => handleEdit(room.id)} className="p-1.5 text-[var(--muted)] hover:text-[var(--accent)] hover:bg-[var(--bg)] rounded-md transition-colors" title="Editar">
                                                    <Pencil size={18} />
                                                </button>
                                                <button onClick={() => handleDelete(room.id, room.nome)} className="p-1.5 text-[var(--muted)] hover:text-red-600 hover:bg-red-50 rounded-md transition-colors" title="Excluir">
                                                    <Trash2 size={18} />
                                                </button>
                                            </div>
                                        ) : (
                                            <div className="flex justify-center">
                                                <button
                                                    onClick={() => navigate(`/room/${room.id}`)}
                                                    className="rounded-lg border border-[var(--line)] bg-[var(--paper)] px-3 py-1.5 text-xs font-medium text-[var(--ink-strong)] transition-colors hover:bg-[var(--bg)] shadow-sm"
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
                                    <td colSpan={3} className="py-12 text-center text-[var(--muted)]">
                                        <div className="flex flex-col items-center justify-center">
                                            <div className="bg-[var(--bg)] p-3 rounded-full mb-3">
                                                <Search size={24} className="text-[var(--muted)] opacity-50" />
                                            </div>
                                            <p>{emptyMessage}</p>
                                        </div>
                                    </td>
                                </tr>
                            )}
                        </tbody>
                    </table>
                </div>
            </div>

            {/* Modal de Exclusão */}
            {isDeleteModalOpen && roomToDelete && (
                <div className="fixed inset-0 bg-black/50 backdrop-blur-sm flex justify-center items-center z-50 px-4">
                    <div className="bg-[var(--paper)] rounded-2xl shadow-xl border border-[var(--line)] flex flex-col gap-6 p-8 w-full max-w-md">
                        <div className="text-center">
                            <div className="mx-auto flex items-center justify-center h-12 w-12 rounded-full bg-red-100 mb-4">
                                <Trash2 className="h-6 w-6 text-red-600" />
                            </div>
                            <h2 className="text-xl font-bold text-[var(--ink-strong)]">Excluir Sala</h2>
                            <p className="text-sm text-[var(--muted)] mt-2">
                                Você tem certeza de que deseja excluir a sala <strong className="text-[var(--ink-strong)]">{roomToDelete.nome}</strong>?<br />Essa ação não poderá ser desfeita.
                            </p>
                        </div>
                        <div className="flex justify-center gap-3 w-full">
                            <button 
                                onClick={cancelDelete} 
                                disabled={isDeleting}
                                className="flex-1 rounded-lg border border-[var(--line)] bg-[var(--paper)] px-4 py-2 text-sm font-medium text-[var(--ink-strong)] hover:bg-[var(--bg)] transition-colors"
                            >
                                Cancelar
                            </button>
                            <button 
                                onClick={() => void confirmDelete()} 
                                disabled={isDeleting}
                                className="flex-1 rounded-lg border border-transparent bg-red-600 px-4 py-2 text-sm font-medium text-white hover:bg-red-700 transition-colors shadow-sm disabled:opacity-50"
                            >
                                {isDeleting ? "Excluindo..." : "Excluir"}
                            </button>
                        </div>
                    </div>
                </div>
            )}
        </div>
    )
}

export default ResourcesView
