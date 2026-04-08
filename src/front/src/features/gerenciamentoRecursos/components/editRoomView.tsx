import { useState } from "react"
import { Button, Card, Input, Checkbox } from "../../../components"
import { useNavigate, useParams } from "react-router-dom"
import { clearMask, maskCurrency } from "../../../utils/masks"
import testRooms from "../data/testResources.json"

interface Resource {
    nome: string;
    valor: string;
    quantidade: string;
    enabled: boolean;
}

const EditRoomView = () => {
    const navigate = useNavigate()
    const { id } = useParams()
    const [showResources, setShowResources] = useState(false)
    const [showAddForm, setShowAddForm] = useState(false)

    const roomFromData = testRooms.find(r => r.id === Number(id))
    const [roomData, setRoomData] = useState({
        nome: roomFromData?.nome || "",
        capacidade: roomFromData?.capacidade || "",
        tipo: roomFromData?.tipo || "",
        rua: roomFromData?.rua || "",
        bairro: roomFromData?.bairro || "",
        cidade: roomFromData?.cidade || "",
        valor: roomFromData?.valor || ""
    })

    const [resources, setResources] = useState<Resource[]>([
        { nome: 'Projetor', valor: 'R$ 50,00', quantidade: '1', enabled: true },
        { nome: 'TV', valor: 'R$ 80,00', quantidade: '1', enabled: false },
        { nome: 'Quadro Branco', valor: 'R$ 20,00', quantidade: '2', enabled: true },
        { nome: 'Marcadores', valor: 'R$ 5,00', quantidade: '10', enabled: true },
        { nome: 'Máquina de café', valor: 'R$ 150,00', quantidade: '1', enabled: false },
        { nome: 'Lanche', valor: 'R$ 15,00', quantidade: '20', enabled: false },
    ])

    const [tempResource, setTempResource] = useState<Omit<Resource, 'enabled'>>({
        nome: "",
        quantidade: "",
        valor: ""
    })

    const roomName = roomData.nome || id || "01-4003"

    const handleConfirm = () => {
        navigate('/resources')
    }

    const handleCancel = () => {
        navigate('/resources')
    }

    const handleAddResource = () => {
        if (tempResource.nome && tempResource.quantidade && tempResource.valor) {
            setResources([...resources, { ...tempResource, enabled: true }])
            setTempResource({ nome: "", quantidade: "", valor: "" })
            setShowAddForm(false)
        }
    }

    const toggleResource = (index: number) => {
        const newResources = [...resources];
        newResources[index].enabled = !newResources[index].enabled;
        setResources(newResources);
    }

    const updateResourceField = (index: number, field: 'valor' | 'quantidade', value: string) => {
        const newResources = [...resources];
        if (field === 'valor') {
            newResources[index].valor = maskCurrency(value);
        } else {
            newResources[index].quantidade = clearMask(value);
        }
        setResources(newResources);
    }

    return (
        <div className="w-full flex flex-col lg:flex-row items-center lg:items-start justify-center gap-8 lg:gap-12 relative px-4 py-8">

            <div className="flex flex-col sm:flex-row items-center sm:items-start gap-6 w-full max-w-[650px] justify-center">

                <Card className="flex flex-col gap-5 p-6 sm:p-8 w-full max-w-[450px]" bgColor="bg-[#EFEFEF]" shadow="shadow-md">
                    <h2 className="text-2xl font-bold text-center text-black mb-2">Editar Sala {roomName}</h2>

                    <div className="flex flex-col gap-3 w-full">
                        <Input label="Nome da sala:" id="nome" value={roomData.nome} onChange={(e) => setRoomData({...roomData, nome: e.target.value})} className="py-2 px-4 shadow-inner" />
                        <Input label="Capacidade:" id="capacidade" value={roomData.capacidade} onChange={(e) => setRoomData({...roomData, capacidade: e.target.value})} className="py-2 px-4 shadow-inner" />
                        <Input label="Tipo de sala:" id="tipo" value={roomData.tipo} onChange={(e) => setRoomData({...roomData, tipo: e.target.value})} className="py-2 px-4 shadow-inner" />

                        <div className="flex gap-4">
                            <Input label="Rua/Complemento:" id="rua" value={roomData.rua} onChange={(e) => setRoomData({...roomData, rua: e.target.value})} containerClassName="flex-1" className="py-2 px-4 shadow-inner" />
                            <Input label="Bairro:" id="bairro" value={roomData.bairro} onChange={(e) => setRoomData({...roomData, bairro: e.target.value})} containerClassName="flex-1" className="py-2 px-4 shadow-inner" />
                        </div>

                        <div className="flex gap-4">
                            <Input label="Cidade:" id="cidade" value={roomData.cidade} onChange={(e) => setRoomData({...roomData, cidade: e.target.value})} containerClassName="flex-1" className="py-2 px-4 shadow-inner" />
                            <Input label="Valor:" id="valor" value={roomData.valor} onChange={(e) => setRoomData({...roomData, valor: e.target.value})} containerClassName="flex-1" className="py-2 px-4 shadow-inner" />
                        </div>
                    </div>

                    <div className="mt-2">
                        <Button
                            text={showResources ? "Ocultar Recursos" : "Editar Recursos"}
                            bgColor="bg-[#D38E6B]"
                            className="text-sm py-2 px-8 rounded-full w-max mx-auto md:mx-0 shadow-sm transition-all"
                            onClick={() => setShowResources(!showResources)}
                        />
                    </div>

                    <div className="flex justify-between gap-4 mt-4">
                        <Button text="Confirmar" width="w-1/2" className="text-sm py-2" bgColor="bg-[#D38E6B]" onClick={handleConfirm} />
                        <Button text="Cancelar" width="w-1/2" className="text-sm py-2" bgColor="bg-[#bd633b]" onClick={handleCancel} />
                    </div>
                </Card>
            </div>

            {showResources && (
                <div className="flex flex-col gap-6 w-full max-w-[500px]">
                    {showAddForm ? (
                        <Card className="animate-in fade-in slide-in-from-bottom-4 duration-300 p-8 border-2 border-[#D38E6B]/40 flex flex-col gap-4 bg-white shadow-2xl relative">
                            <button
                                onClick={() => setShowAddForm(false)}
                                className="absolute top-4 right-4 text-gray-400 hover:text-gray-600"
                            >
                                ✕
                            </button>
                            <h3 className="font-bold text-xl text-[#333333]">Adicionar Novo Recurso</h3>
                            <Input
                                label="Nome do recurso:"
                                value={tempResource.nome}
                                onChange={(e) => setTempResource({ ...tempResource, nome: e.target.value })}
                                className="py-2 px-3 text-sm"
                            />
                            <div className="flex gap-4">
                                <Input
                                    label="Quantidade:"
                                    value={tempResource.quantidade}
                                    onChange={(e) => setTempResource({ ...tempResource, quantidade: clearMask(e.target.value) })}
                                    containerClassName="flex-1"
                                    className="py-2 px-3 text-sm"
                                />
                                <Input
                                    label="Valor Unitário:"
                                    value={tempResource.valor}
                                    onChange={(e) => setTempResource({ ...tempResource, valor: maskCurrency(e.target.value) })}
                                    containerClassName="flex-1"
                                    className="py-2 px-3 text-sm"
                                />
                            </div>
                            <div className="flex flex-col gap-2 mt-4">
                                <Button
                                    text="Incluir Recurso"
                                    className="text-lg py-2"
                                    onClick={handleAddResource}
                                />
                                <button
                                    onClick={() => setShowAddForm(false)}
                                    className="text-sm text-gray-500 hover:text-[#D38E6B] transition-colors py-2"
                                >
                                    Cancelar e Voltar
                                </button>
                            </div>
                        </Card>
                    ) : (
                        <Card className="flex flex-col gap-4 p-6 sm:p-8 w-full animate-in fade-in duration-300" bgColor="bg-[#EFEFEF]" shadow="shadow-md">
                            <h2 className="text-2xl font-bold text-center text-black mb-4">Recursos Atuais</h2>

                            <div className="grid grid-cols-[1.5fr_1fr_1fr] gap-4 mb-2 text-sm font-bold text-black px-2">
                                <div>Recurso</div>
                                <div className="text-center">Valor</div>
                                <div className="text-center">Qnt</div>
                            </div>

                            <div className="flex flex-col gap-3 max-h-[400px] overflow-y-auto pr-2 scrollbar-hide">
                                {resources.map((resource, i) => (
                                    <div key={i} className={`grid grid-cols-[1.5fr_1fr_1fr] gap-3 items-center p-2 rounded-lg transition-colors ${resource.enabled ? 'bg-[#D38E6B]/10' : 'opacity-60'}`}>
                                        <Checkbox
                                            label={resource.nome}
                                            id={`res-${i}`}
                                            className="text-xs sm:text-sm font-semibold"
                                            checked={resource.enabled}
                                            onChange={() => toggleResource(i)}
                                        />
                                        <input
                                            className="w-full py-1 px-2 border-b border-gray-300 bg-transparent text-center text-sm focus:outline-none focus:border-[#D38E6B]"
                                            value={resource.valor}
                                            onChange={(e) => updateResourceField(i, 'valor', e.target.value)}
                                            disabled={!resource.enabled}
                                        />
                                        <input
                                            className="w-full py-1 px-2 border-b border-gray-300 bg-transparent text-center text-sm focus:outline-none focus:border-[#D38E6B]"
                                            value={resource.quantidade}
                                            onChange={(e) => updateResourceField(i, 'quantidade', e.target.value)}
                                            disabled={!resource.enabled}
                                        />
                                    </div>
                                ))}
                            </div>

                            <div className="mt-4 flex justify-center lg:justify-start">
                                <Button
                                    text="+ Novo Recurso"
                                    className="text-xs py-2 px-6 rounded-full w-auto shadow-sm"
                                    bgColor="bg-[#D38E6B]"
                                    onClick={() => setShowAddForm(true)}
                                />
                            </div>

                            <div className="flex flex-col min-[400px]:flex-row justify-between gap-4 mt-6 pt-4 border-t border-gray-300">
                                <Button text="Salvar Alterações" width="w-full min-[400px]:w-1/2" className="text-xs py-2" bgColor="bg-[#D38E6B]" onClick={() => setShowResources(false)} />
                                <Button text="Voltar" width="w-full min-[400px]:w-1/2" className="text-xs py-2" bgColor="bg-[#bd633b]" onClick={() => setShowResources(false)} />
                            </div>
                        </Card>
                    )}
                </div>
            )}
        </div>
    )
}

export default EditRoomView
