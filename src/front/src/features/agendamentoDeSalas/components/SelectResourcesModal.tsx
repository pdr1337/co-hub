import React, { useState } from "react";
import { Button, Card } from "../../../components";
import { clearMask } from "../../../utils/masks";

interface Resource {
    id: string;
    nome: string;
    valor: string;
    unidade?: string;
}

interface SelectResourcesModalProps {
    isOpen: boolean;
    onClose: () => void;
    resources: Resource[];
    onConfirm: (data: { selectedResources: Record<string, number>, hours: number }) => void;
    roomName: string;
    roomPrice: string;
}

const SelectResourcesModal: React.FC<SelectResourcesModalProps> = ({
    isOpen,
    onClose,
    resources,
    onConfirm,
    roomName,
    roomPrice
}) => {
    const [step, setStep] = useState(1);
    const [hours, setHours] = useState(1);
    const [selectedQuantities, setSelectedQuantities] = useState<Record<string, number>>({});
    const [receiptCode] = useState(() => `#S2-TI2-${Math.floor(Math.random() * 10000)}`);

    if (!isOpen) return null;

    const handleQuantityChange = (id: string, value: string) => {
        const qty = parseInt(clearMask(value)) || 0;
        setSelectedQuantities((prev) => ({
            ...prev,
            [id]: qty,
        }));
    };

    const handleConfirm = () => {
        if (step === 1) {
            setStep(2);
        } else {
            onConfirm({ selectedResources: selectedQuantities, hours });
        }
    };

    const handleBack = () => {
        if (step === 2) {
            setStep(1);
        } else {
            onClose();
        }
    };

    const calculateResourcesTotal = () => {
        let total = 0;
        resources.forEach(res => {
            const qty = selectedQuantities[res.id] || 0;
            if (qty > 0) {
                const numericValue = parseFloat(res.valor.replace(/[^\d,]/g, "").replace(",", "."));
                total += numericValue * qty;
            }
        });
        return total;
    };

    const calculateGrandTotal = () => {
        const roomValue = parseFloat(roomPrice.replace(/[^\d,]/g, "").replace(",", "."));
        return calculateResourcesTotal() + (roomValue * hours);
    };

    const formatBRL = (value: number) => {
        return value.toLocaleString('pt-BR', { style: 'currency', currency: 'BRL' });
    };

    const hasSelection = Object.values(selectedQuantities).some(qty => qty > 0);

    return (
        <div className="fixed inset-0 z-[100] flex items-center justify-center bg-black/45 backdrop-blur-md p-4 transition-all duration-500 animate-in fade-in">
            <Card className="w-full max-w-lg p-6 sm:p-8 flex flex-col gap-5 shadow-[0_20px_50px_rgba(0,0,0,0.1)] border border-[#EAE5D9] bg-[#FDFCF5] relative animate-in zoom-in-95 slide-in-from-bottom-4 duration-500 max-h-[90vh]">
                <button
                    onClick={onClose}
                    className="absolute top-4 right-4 text-gray-300 hover:text-[#D38E6B] transition-all duration-300 cursor-pointer p-2 hover:bg-[#D38E6B]/5 rounded-full"
                    aria-label="Fechar"
                >
                    <span className="text-xl leading-none">✕</span>
                </button>

                <div className="flex flex-col gap-2">
                    <h2 className="text-2xl font-bold text-[#333333] tracking-tight">
                        {step === 1 ? "Recursos Adicionais" : "Confirmar Reserva"}
                    </h2>
                    <p className="text-gray-500 text-sm italic leading-relaxed">
                        {step === 1
                            ? "Personalize sua reserva selecionando os itens necessários."
                            : "Verifique os detalhes abaixo para finalizar."}
                    </p>
                </div>

                {step === 1 ? (
                    <div className="flex flex-col gap-4 overflow-y-auto pr-2 scrollbar-hide custom-scrollbar flex-1 pb-4">
                        <div className="grid grid-cols-[2fr_1fr_1.2fr] gap-3 px-4 text-[10px] font-black text-gray-400 uppercase tracking-widest">
                            <div>Recurso</div>
                            <div className="text-center">Quantidade</div>
                            <div className="text-right">Valor Unit.</div>
                        </div>

                        {resources.map((resource) => (
                            <div
                                key={resource.id}
                                className="bg-white p-4 rounded-[20px] shadow-sm border border-[#EAE5D9] grid grid-cols-[2fr_1fr_1.2fr] gap-3 items-center group hover:border-[#D38E6B] hover:shadow-md transition-all duration-300"
                            >
                                <div className="flex flex-col">
                                    <span className="font-bold text-[#333333] capitalize text-base">{resource.nome}</span>
                                    {resource.unidade && (
                                        <span className="text-[10px] text-gray-400 font-medium">por {resource.unidade}</span>
                                    )}
                                </div>
                                <div className="flex justify-center">
                                    <input
                                        type="text"
                                        className="w-14 bg-[#F9F8F3] border-2 border-[#EAE5D9]/50 focus:border-[#D38E6B] focus:bg-white text-center py-1.5 rounded-xl focus:outline-none font-bold text-[#333333] transition-all duration-300"
                                        value={selectedQuantities[resource.id] || ""}
                                        onChange={(e) => handleQuantityChange(resource.id, e.target.value)}
                                        placeholder="0"
                                    />
                                </div>
                                <div className="text-right font-bold text-[#D38E6B] text-base">{resource.valor}</div>
                            </div>
                        ))}
                    </div>
                ) : (
                    <div className="flex flex-col gap-5 overflow-y-auto pr-2 scrollbar-hide custom-scrollbar flex-1 pb-6">
                        <div className="bg-[#D38E6B]/5 p-5 rounded-[25px] border border-[#D38E6B]/20 flex flex-col gap-4">
                            <label className="text-sm font-bold text-[#333333] uppercase tracking-wider text-center">Tempo de Reserva (Horas)</label>
                            <div className="flex items-center justify-center gap-6">
                                <button
                                    onClick={() => setHours(Math.max(1, hours - 1))}
                                    className="w-10 h-10 rounded-full border-2 border-[#D38E6B] text-[#D38E6B] font-bold text-xl hover:bg-[#D38E6B] hover:text-white transition-all active:scale-95"
                                >-</button>
                                <span className="text-4xl font-black text-[#333333] min-w-[60px] text-center">{hours}</span>
                                <button
                                    onClick={() => setHours(hours + 1)}
                                    className="w-10 h-10 rounded-full border-2 border-[#D38E6B] text-[#D38E6B] font-bold text-xl hover:bg-[#D38E6B] hover:text-white transition-all active:scale-95"
                                >+</button>
                            </div>
                        </div>

                        <div className="bg-white p-6 rounded-[30px] border-2 border-[#EAE5D9] flex flex-col gap-4 shadow-sm relative">
                            <h3 className="text-lg font-black text-[#333333] border-b border-[#EAE5D9] pb-3 mb-2 flex items-center justify-between">
                                Recibo da Reserva
                                <span className="text-[10px] text-gray-300 font-medium tracking-widest uppercase">{receiptCode}</span>
                            </h3>

                            <div className="flex flex-col gap-3">
                                <div className="flex justify-between items-center bg-[#F9F8F3] p-4 rounded-2xl border border-[#EAE5D9]/30">
                                    <div className="flex flex-col">
                                        <span className="text-[10px] font-black text-gray-400 uppercase">SALA</span>
                                        <span className="font-bold text-[#333333] leading-tight">{roomName}</span>
                                    </div>
                                    <div className="text-right">
                                        <span className="text-[11px] font-bold text-gray-400">{hours}h x {roomPrice}</span>
                                        <div className="font-bold text-[#333333]">{formatBRL(parseFloat(roomPrice.replace(/[^\d,]/g, "").replace(",", ".")) * hours)}</div>
                                    </div>
                                </div>

                                {/* Detalhe dos Recursos */}
                                {hasSelection && (
                                    <div className="flex flex-col gap-2.5 border-t border-dashed border-[#EAE5D9] pt-4 mt-1">
                                        <span className="text-[10px] font-black text-gray-400 uppercase mb-1 tracking-widest">RECURSOS ADICIONAIS</span>
                                        {resources.map(res => {
                                            const qty = selectedQuantities[res.id] || 0;
                                            if (qty <= 0) return null;

                                            const unitVal = parseFloat(res.valor.replace(/[^\d,]/g, "").replace(",", "."));
                                            return (
                                                <div key={res.id} className="flex justify-between items-start text-sm">
                                                    <span className="text-gray-600 font-medium lowercase first-letter:uppercase">
                                                        <span className="text-[#333333] font-bold underline decoration-[#D38E6B]/30">{qty}x</span> {res.nome}
                                                    </span>
                                                    <span className="font-bold text-[#333333] ml-4 whitespace-nowrap">{formatBRL(unitVal * qty)}</span>
                                                </div>
                                            );
                                        })}
                                    </div>
                                )}
                            </div>
                        </div>
                    </div>
                )}

                <div className="flex flex-col gap-4 mt-auto">
                    <div className="bg-[#D38E6B] p-5 rounded-[2rem] flex justify-between items-center shadow-lg shadow-[#D38E6B]/30 animate-in fade-in slide-in-from-bottom-2">
                        <div className="flex flex-col">
                            <span className="font-black text-white uppercase tracking-wider text-[10px] opacity-90">Valor Final</span>
                            <span className="text-sm font-bold text-white/95">Confirmar Reserva</span>
                        </div>
                        <span className="text-2xl font-black text-white">
                            {step === 1 ? formatBRL(calculateResourcesTotal()) : formatBRL(calculateGrandTotal())}
                        </span>
                    </div>

                    <div className="h-px bg-gradient-to-r from-transparent via-[#EAE5D9] to-transparent w-full" />

                    <Button
                        text={step === 1 ? "Avançar para Detalhes" : "Confirmar e Finalizar"}
                        onClick={handleConfirm}
                        className="py-3.5 text-xl shadow-lg hover:scale-[1.01] transition-transform !bg-[#333333] !text-white"
                    />

                    <button
                        onClick={handleBack}
                        className="text-[10px] font-black text-gray-300 hover:text-[#D38E6B] transition-colors self-center py-1 group flex items-center gap-2 uppercase tracking-widest"
                    >
                        {step === 2 ? "← Voltar para seleção" : "Sair sem selecionar"}
                    </button>
                </div>
            </Card>

            <style>{`
                .custom-scrollbar::-webkit-scrollbar {
                    width: 4px;
                }
                .custom-scrollbar::-webkit-scrollbar-track {
                    background: #F9F8F3;
                    border-radius: 10px;
                }
                .custom-scrollbar::-webkit-scrollbar-thumb {
                    background: #EAE5D9;
                    border-radius: 10px;
                }
                .custom-scrollbar::-webkit-scrollbar-thumb:hover {
                    background: #D38E6B;
                }
                .scrollbar-hide::-webkit-scrollbar {
                    display: none;
                }
            `}</style>
        </div>
    );
};

export default SelectResourcesModal;
