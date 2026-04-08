import { useState } from "react"
import { Button, Card, Input, Select } from "../../../components"
import { clearMask, maskCurrency } from "../../../utils/masks"

interface Resource {
    nome: string;
    quantidade: string;
    valor: string;
}

const CreateRoom = () => {
    const [roomData, setRoomData] = useState({
        nomeSala: "",
        capacidade: "",
        tipoSala: "",
        ruaComplemento: "",
        bairro: "",
        cidade: "",
        valor: ""
    })

    const [resources, setResources] = useState<Resource[]>([])
    const [showResourceForm, setShowResourceForm] = useState(false)
    const [tempResource, setTempResource] = useState<Resource>({
        nome: "",
        quantidade: "",
        valor: ""
    })

    const updateRoomData = (newData: Partial<typeof roomData>) => {
        setRoomData((prev) => ({ ...prev, ...newData }))
    }

    const handleAddResource = () => {
        if (tempResource.nome && tempResource.quantidade && tempResource.valor) {
            setResources([...resources, tempResource])
            setTempResource({ nome: "", quantidade: "", valor: "" })
            setShowResourceForm(false)
        }
    }

    const roomTypeOptions = [
        { key: "privada", value: "Privada" },
        { key: "compartilhada", value: "Compartilhada" },
        { key: "reuniao", value: "Reunião" }
    ]

    const handleCreateRoom = () => {
        console.log("Room Data:", { ...roomData, resources })
    }

    return (
        <div className="flex flex-col items-center justify-center min-h-screen py-10 px-4 bg-[#FDFCF5] transition-all duration-300">
            <div className="max-w-6xl w-full flex flex-col md:flex-row gap-8 items-start justify-center">
                <Card className="w-full md:w-[450px] p-8 flex flex-col gap-6 shadow-2xl border border-[#EAE5D9]">
                    <div className="flex flex-col gap-4">
                        <Input
                            label="Nome da sala:"
                            placeholder="Ex: Sala Platinum"
                            value={roomData.nomeSala}
                            onChange={(e) => updateRoomData({ nomeSala: e.target.value })}
                            bgColor="bg-[#F9F8F3]"
                        />

                        <Input
                            label="Capacidade:"
                            placeholder="0"
                            value={roomData.capacidade}
                            onChange={(e) => updateRoomData({ capacidade: clearMask(e.target.value) })}
                            bgColor="bg-[#F9F8F3]"
                        />

                        <Select
                            label="Tipo de Sala:"
                            options={roomTypeOptions}
                            value={roomData.tipoSala}
                            onChange={(value) => updateRoomData({ tipoSala: value })}
                            placeholder="Selecione o tipo"
                            bgColor="bg-[#F9F8F3]"
                        />

                        <div className="flex flex-row gap-4 w-full">
                            <Input
                                label="Rua/Complemento"
                                placeholder="..."
                                value={roomData.ruaComplemento}
                                onChange={(e) => updateRoomData({ ruaComplemento: e.target.value })}
                                containerClassName="flex-1"
                                bgColor="bg-[#F9F8F3]"
                            />
                            <Input
                                label="Bairro"
                                placeholder="..."
                                value={roomData.bairro}
                                onChange={(e) => updateRoomData({ bairro: e.target.value })}
                                containerClassName="flex-1"
                                bgColor="bg-[#F9F8F3]"
                            />
                        </div>

                        <div className="flex flex-row gap-4 w-full">
                            <Input
                                label="Cidade"
                                placeholder="..."
                                value={roomData.cidade}
                                onChange={(e) => updateRoomData({ cidade: e.target.value })}
                                containerClassName="flex-1"
                                bgColor="bg-[#F9F8F3]"
                            />
                            <Input
                                label="Valor / Hora"
                                placeholder="R$ 0,00"
                                value={roomData.valor}
                                onChange={(e) => updateRoomData({ valor: maskCurrency(e.target.value) })}
                                containerClassName="flex-1"
                                bgColor="bg-[#F9F8F3]"
                            />
                        </div>
                    </div>

                    <div className="flex flex-col gap-4 mt-2">
                        <button
                            className="text-[#D38E6B] font-semibold text-lg flex items-center justify-center gap-2 hover:bg-[#D38E6B]/5 py-2 rounded-xl transition-all"
                            onClick={() => setShowResourceForm(true)}
                        >
                            <span className="text-2xl">+</span> Adicionar Recursos
                        </button>

                        <div className="h-px bg-[#EAE5D9] w-full" />

                        <Button
                            text="Finalizar Cadastro"
                            onClick={handleCreateRoom}
                            width="w-full"
                        />
                    </div>
                </Card>

                <div className="flex-1 w-full max-w-[500px] flex flex-col gap-6">
                    {showResourceForm ? (
                        <Card className="animate-in fade-in slide-in-from-top-4 duration-300 p-8 border-2 border-[#D38E6B]/30 flex flex-col gap-4 bg-white relative">
                            <button
                                onClick={() => setShowResourceForm(false)}
                                className="absolute top-4 right-4 text-gray-400 hover:text-gray-600"
                            >
                                ✕
                            </button>
                            <h3 className="font-bold text-xl text-[#333333]">Novo Recurso</h3>
                            <Input
                                label="Nome do recurso:"
                                value={tempResource.nome}
                                onChange={(e) => setTempResource({ ...tempResource, nome: e.target.value })}
                            />
                            <div className="flex gap-4">
                                <Input
                                    label="Quantidade:"
                                    value={tempResource.quantidade}
                                    onChange={(e) => setTempResource({ ...tempResource, quantidade: clearMask(e.target.value) })}
                                    containerClassName="flex-1"
                                />
                                <Input
                                    label="Valor Unitário:"
                                    value={tempResource.valor}
                                    onChange={(e) => setTempResource({ ...tempResource, valor: maskCurrency(e.target.value) })}
                                    containerClassName="flex-1"
                                />
                            </div>
                            <Button
                                text="Adicionar à Sala"
                                className="mt-2 text-xl py-2"
                                onClick={handleAddResource}
                            />
                            <button 
                                onClick={() => setShowResourceForm(false)}
                                className="text-sm text-gray-400 hover:text-[#D38E6B] transition-colors mt-1"
                            >
                                Cancelar
                            </button>
                        </Card>
                    ) : (
                        <>
                            <div className="text-center md:text-left">
                                <h2 className="text-xl font-bold text-[#333333] mb-2">Recursos da Sala</h2>
                                <p className="text-gray-500 text-sm italic">Clique em "Adicionar Recursos" para incluir itens como café, impressora, etc.</p>
                            </div>

                            {/* Resources List */}
                            {resources.length > 0 && (
                                <div className="flex flex-col gap-3 max-h-[500px] overflow-y-auto pr-2 scrollbar-hide animate-in fade-in duration-500">
                                    <div className="grid grid-cols-[1.5fr_1fr_1fr_0.5fr] gap-4 px-4 text-xs font-bold text-gray-400 uppercase">
                                        <div>Nome</div>
                                        <div className="text-center">Qnt</div>
                                        <div className="text-center">Valor</div>
                                        <div></div>
                                    </div>
                                    {resources.map((resource, index) => (
                                        <div
                                            key={index}
                                            className="bg-white p-4 rounded-2xl shadow-sm border border-[#EAE5D9] grid grid-cols-[1.5fr_1fr_1fr_0.5fr] gap-4 items-center group hover:border-[#D38E6B] transition-all"
                                        >
                                            <span className="font-bold text-[#333333] capitalize truncate">{resource.nome}</span>
                                            
                                            <input 
                                                className="w-full bg-transparent border-b border-gray-200 text-center py-1 focus:outline-none focus:border-[#D38E6B] text-sm"
                                                value={resource.quantidade}
                                                onChange={(e) => {
                                                    const newRes = [...resources];
                                                    newRes[index].quantidade = clearMask(e.target.value);
                                                    setResources(newRes);
                                                }}
                                            />

                                            <input 
                                                className="w-full bg-transparent border-b border-gray-200 text-center py-1 focus:outline-none focus:border-[#D38E6B] text-sm"
                                                value={resource.valor}
                                                onChange={(e) => {
                                                    const newRes = [...resources];
                                                    newRes[index].valor = maskCurrency(e.target.value);
                                                    setResources(newRes);
                                                }}
                                            />

                                            <button
                                                className="text-red-300 hover:text-red-500 flex justify-center transition-all px-2"
                                                onClick={() => setResources(resources.filter((_, i) => i !== index))}
                                                title="Remover"
                                            >
                                                ✕
                                            </button>
                                        </div>
                                    ))}
                                </div>
                            )}
                        </>
                    )}
                </div>
            </div>
        </div>
    )
}

export default CreateRoom
