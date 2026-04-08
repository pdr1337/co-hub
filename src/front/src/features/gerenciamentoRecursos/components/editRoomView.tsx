import { useState } from "react"
import { Button, Card, Input, Checkbox } from "../../../components"
import { useNavigate, useParams } from "react-router-dom"

const EditRoomView = () => {
    const navigate = useNavigate()
    const { id } = useParams()
    const [showResources, setShowResources] = useState(false)

    // Using a mocked room name for the UI, in a real app this would be fetched via id
    const roomName = id || "01-4003"

    const handleConfirm = () => {
        // Logic to confirm edit
        navigate('/resources')
    }

    const handleCancel = () => {
        navigate('/resources')
    }

    return (
        <div className="w-full flex flex-col lg:flex-row items-center lg:items-start justify-center gap-8 lg:gap-12 relative px-4">
            
            {/* Left section: Avatar + Editar Sala */}
            <div className="flex flex-col sm:flex-row items-center sm:items-start gap-6 w-full max-w-[650px] justify-center">
                
                <Card className="flex flex-col gap-5 p-6 sm:p-8 w-full max-w-[450px]" bgColor="bg-[#EFEFEF]" shadow="shadow-md">
                    <h2 className="text-2xl font-bold text-center text-black mb-2">Editar Sala {roomName}</h2>
                    
                    <div className="flex flex-col gap-3 w-full">
                        <Input label="Nome da sala:" id="nome" className="py-2 px-4 shadow-inner" />
                        <Input label="Capacidade:" id="capacidade" className="py-2 px-4 shadow-inner" />
                        <Input label="Tipo de sala:" id="tipo" className="py-2 px-4 shadow-inner" />
                        
                        <div className="flex gap-4">
                            <Input label="Rua/Complemento:" id="rua" containerClassName="flex-1" className="py-2 px-4 shadow-inner" />
                            <Input label="Bairro:" id="bairro" containerClassName="flex-1" className="py-2 px-4 shadow-inner" />
                        </div>
                        
                        <div className="flex gap-4">
                            <Input label="Cidade:" id="cidade" containerClassName="flex-1" className="py-2 px-4 shadow-inner" />
                            <Input label="Valor:" id="valor" containerClassName="flex-1" className="py-2 px-4 shadow-inner" />
                        </div>
                    </div>

                    <div className="mt-2">
                        <Button 
                            text="Editar Recursos" 
                            bgColor="bg-[#D38E6B]" 
                            className="text-sm py-2 px-8 rounded-full w-max mx-auto md:mx-0 shadow-sm" 
                            onClick={() => setShowResources(!showResources)} 
                        />
                    </div>

                    <div className="flex justify-between gap-4 mt-4">
                        <Button text="Confirmar" width="w-1/2" className="text-sm py-2" bgColor="bg-[#D38E6B]" onClick={handleConfirm} />
                        <Button text="Cancelar" width="w-1/2" className="text-sm py-2" bgColor="bg-[#bd633b]" onClick={handleCancel} />
                    </div>
                </Card>
            </div>

            {/* Right section: Editar Recursos */}
            {showResources && (
                <Card className="flex flex-col gap-4 p-6 sm:p-8 w-full max-w-[450px]" bgColor="bg-[#EFEFEF]" shadow="shadow-md">
                    <h2 className="text-2xl font-bold text-center text-black mb-2">Editar Recursos</h2>
                    
                    <div className="grid grid-cols-[1.5fr_1fr_1fr] gap-4 mb-1 text-sm font-medium text-black px-2">
                        <div>Recursos</div>
                        <div className="text-center">Valor</div>
                        <div className="text-center">Quantidade</div>
                    </div>

                    <div className="flex flex-col gap-3">
                        {[
                            'Projetor', 'TV', 'Quadro Branco', 'Marcadores', 'Máquina de café', 'Lanche'
                        ].map((resource, i) => (
                            <div key={i} className="grid grid-cols-[1.5fr_1fr_1fr] gap-4 items-center">
                                <Checkbox label={resource} id={`res-${i}`} className="text-xs sm:text-sm" />
                                <Input label="" containerClassName="w-full" className="py-2 px-3 shadow-inner text-sm" />
                                <Input label="" containerClassName="w-full" className="py-2 px-3 shadow-inner text-sm" />
                            </div>
                        ))}
                    </div>

                    <div className="mt-6 flex justify-center lg:justify-start">
                        <Button text="Adicionar Novo Recurso" className="text-sm py-2 px-6 rounded-[20px] w-auto shadow-sm" bgColor="bg-[#D38E6B]" />
                    </div>

                    <div className="flex flex-col min-[400px]:flex-row justify-between gap-4 mt-8">
                        <Button text="Confirmar" width="w-full min-[400px]:w-1/2" className="text-sm py-2" bgColor="bg-[#D38E6B]" onClick={() => setShowResources(false)} />
                        <Button text="Cancelar" width="w-full min-[400px]:w-1/2" className="text-sm py-2" bgColor="bg-[#bd633b]" onClick={() => setShowResources(false)} />
                    </div>
                </Card>
            )}
        </div>
    )
}

export default EditRoomView
