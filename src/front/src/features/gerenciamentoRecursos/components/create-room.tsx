import { useRef, useState } from "react";
import { useNavigate } from "react-router-dom";
import { Button, Card, Checkbox, Input, Select } from "../../../components";
import { getApiErrorMessage } from "../../../services/auth";
import { createRoomRequest } from "../../../services/rooms";
import { clearMask, maskCurrency } from "../../../utils/masks";
import type { CreateRoomResourcePayload } from "../../../types/room";

const roomTypeOptions = [
    { key: "Sala Individual", value: "Sala Individual" },
    { key: "Sala Compartilhada", value: "Sala Compartilhada" },
    { key: "Sala de Reuniao", value: "Sala de Reuniao" }
];

type FormErrors = Partial<Record<
    "nomeSala" | "capacidade" | "tipoSala" | "ruaComplemento" | "bairro" | "cidade" | "valor" | "mapaUrl" | "imagemSala" | "recursos",
    string
>>;

interface ResourceFormItem {
    id: string;
    nome: string;
    quantidade: string;
    valor: string;
    enabled: boolean;
}

const createResourceItem = (
    id: string,
    nome: string,
    valor: string,
    quantidade: string,
    enabled: boolean
): ResourceFormItem => ({
    id,
    nome,
    valor,
    quantidade,
    enabled
});

const createInitialResources = () => ([
    createResourceItem("resource-1", "Projetor", "R$ 50,00", "1", true),
    createResourceItem("resource-2", "TV", "R$ 80,00", "1", false),
    createResourceItem("resource-3", "Quadro Branco", "R$ 20,00", "2", true),
    createResourceItem("resource-4", "Marcadores", "R$ 5,00", "10", true),
    createResourceItem("resource-5", "Maquina de cafe", "R$ 150,00", "1", false),
    createResourceItem("resource-6", "Lanche", "R$ 15,00", "20", false)
]);

const cloneResources = (resources: ResourceFormItem[]) => resources.map((resource) => ({ ...resource }));

const CreateRoom = () => {
    const navigate = useNavigate();
    const nextResourceId = useRef(7);
    const [roomData, setRoomData] = useState({
        nomeSala: "",
        capacidade: "",
        tipoSala: "",
        ruaComplemento: "",
        bairro: "",
        cidade: "",
        valor: "",
        mapaUrl: ""
    });
    const [imagemSala, setImagemSala] = useState<File | null>(null);
    const [resources, setResources] = useState<ResourceFormItem[]>(() => createInitialResources());
    const [savedResources, setSavedResources] = useState<ResourceFormItem[]>(() => createInitialResources());
    const [showAddForm, setShowAddForm] = useState(false);
    const [resourceFeedback, setResourceFeedback] = useState("");
    const [tempResource, setTempResource] = useState({
        nome: "",
        quantidade: "",
        valor: ""
    });
    const [errors, setErrors] = useState<FormErrors>({});
    const [errorMessage, setErrorMessage] = useState("");
    const [successMessage, setSuccessMessage] = useState("");
    const [isSubmitting, setIsSubmitting] = useState(false);

    const updateRoomData = (newData: Partial<typeof roomData>) => {
        setRoomData((prev) => ({ ...prev, ...newData }));
    };

    const parseCurrency = (value: string) => {
        const digits = clearMask(value);
        if (!digits) {
            return 0;
        }
        return Number(digits) / 100;
    };

    const validate = () => {
        const nextErrors: FormErrors = {};

        if (!roomData.nomeSala.trim()) {
            nextErrors.nomeSala = "Informe nome da sala.";
        }

        if (!roomData.capacidade || Number(roomData.capacidade) < 1) {
            nextErrors.capacidade = "Informe capacidade valida.";
        }

        if (!roomData.tipoSala) {
            nextErrors.tipoSala = "Selecione tipo da sala.";
        }

        if (!roomData.ruaComplemento.trim()) {
            nextErrors.ruaComplemento = "Informe rua e complemento.";
        }

        if (!roomData.bairro.trim()) {
            nextErrors.bairro = "Informe bairro.";
        }

        if (!roomData.cidade.trim()) {
            nextErrors.cidade = "Informe cidade.";
        }

        if (parseCurrency(roomData.valor) <= 0) {
            nextErrors.valor = "Informe valor por hora valido.";
        }

        if (!imagemSala) {
            nextErrors.imagemSala = "Selecione imagem principal da sala.";
        }

        if (roomData.mapaUrl.trim()) {
            try {
                new URL(roomData.mapaUrl);
            } catch {
                nextErrors.mapaUrl = "Informe URL valida para o mapa.";
            }
        }

        const hasInvalidResource = resources.some((resource) => resource.enabled && (
            !resource.nome.trim() ||
            Number(resource.quantidade) < 1 ||
            parseCurrency(resource.valor) < 0
        ));

        if (hasInvalidResource) {
            nextErrors.recursos = "Preencha recursos com nome, quantidade positiva e valor valido.";
        }

        setErrors(nextErrors);
        return Object.keys(nextErrors).length === 0;
    };

    const updateResource = (index: number, newData: Partial<ResourceFormItem>) => {
        setResources((prev) => prev.map((resource, resourceIndex) => (
            resourceIndex === index ? { ...resource, ...newData } : resource
        )));
        setResourceFeedback("");
    };

    const handleAddResource = () => {
        if (!tempResource.nome.trim() || Number(tempResource.quantidade) < 1 || parseCurrency(tempResource.valor) < 0) {
            setErrors((prev) => ({ ...prev, recursos: "Preencha novo recurso com nome, quantidade positiva e valor valido." }));
            return;
        }

        const nextItem = createResourceItem(
            `resource-${nextResourceId.current}`,
            tempResource.nome.trim(),
            tempResource.valor,
            tempResource.quantidade,
            true
        );

        nextResourceId.current += 1;
        setResources((prev) => [...prev, nextItem]);
        setTempResource({ nome: "", quantidade: "", valor: "" });
        setErrors((prev) => ({ ...prev, recursos: undefined }));
        setResourceFeedback("Novo recurso adicionado ao rascunho da sala.");
        setShowAddForm(false);
    };

    const saveResourceChanges = () => {
        setSavedResources(cloneResources(resources));
        setResourceFeedback("Alteracoes dos recursos salvas no rascunho.");
    };

    const buildResourcePayload = (): CreateRoomResourcePayload[] => {
        return resources
            .filter((resource) => resource.enabled)
            .map((resource) => ({
            nome: resource.nome.trim(),
            quantidade: Number(resource.quantidade),
            valor: parseCurrency(resource.valor)
        }));
    };

    const restoreSavedResources = () => {
        setResources(cloneResources(savedResources));
        setTempResource({ nome: "", quantidade: "", valor: "" });
        setShowAddForm(false);
        setResourceFeedback("Recursos voltaram para ultima versao salva.");
    };

    const handleCreateRoom = async () => {
        setSuccessMessage("");
        setErrorMessage("");

        if (!validate()) {
            return;
        }

        if (!imagemSala) {
            return;
        }

        setIsSubmitting(true);

        try {
            await createRoomRequest({
                nome: roomData.nomeSala.trim(),
                capacidade: Number(roomData.capacidade),
                tipo: roomData.tipoSala,
                ruaComplemento: roomData.ruaComplemento.trim(),
                bairro: roomData.bairro.trim(),
                cidade: roomData.cidade.trim(),
                valorHora: parseCurrency(roomData.valor),
                mapaUrl: roomData.mapaUrl.trim(),
                recursos: buildResourcePayload(),
                imagemSala
            });

            setSuccessMessage("Sala cadastrada com sucesso.");
            navigate("/resources", { state: { feedbackMessage: "Sala cadastrada com sucesso." } });
        } catch (error) {
            setErrorMessage(getApiErrorMessage(error, "Nao foi possivel cadastrar a sala."));
        } finally {
            setIsSubmitting(false);
        }
    };

    return (
        <div className="flex flex-col items-center justify-center min-h-screen py-10 px-4 bg-[#FDFCF5] transition-all duration-300">
            <div className="max-w-6xl w-full flex flex-col md:flex-row gap-8 items-start justify-center">
                <Card className="w-full md:w-[450px] p-8 flex flex-col gap-6 shadow-2xl border border-[#EAE5D9]">
                    <div className="flex flex-col gap-2">
                        <h1 className="text-3xl font-bold text-[#333333]">Cadastrar Sala</h1>
                        <p className="text-sm text-[#6F6257]">
                            Preencha dados principais da sala mantendo padrao visual ja usado no sistema.
                        </p>
                    </div>

                    {successMessage && (
                        <div className="rounded-[1.2rem] border border-[#a9c7aa] bg-[#eef8ef] px-4 py-3 text-sm text-[#355b37]">
                            {successMessage}
                        </div>
                    )}

                    {errorMessage && (
                        <div className="rounded-[1.2rem] border border-[#d08a7a] bg-[#fff0eb] px-4 py-3 text-sm text-[#8f452f]">
                            {errorMessage}
                        </div>
                    )}

                    <div className="flex flex-col gap-4">
                        <Input
                            label="Nome da sala:"
                            placeholder="Ex: Sala Platinum"
                            value={roomData.nomeSala}
                            onChange={(e) => updateRoomData({ nomeSala: e.target.value })}
                            bgColor="bg-[#F9F8F3]"
                            error={Boolean(errors.nomeSala)}
                            errorMessage={errors.nomeSala}
                        />

                        <Input
                            label="Capacidade:"
                            placeholder="0"
                            value={roomData.capacidade}
                            onChange={(e) => updateRoomData({ capacidade: clearMask(e.target.value) })}
                            bgColor="bg-[#F9F8F3]"
                            error={Boolean(errors.capacidade)}
                            errorMessage={errors.capacidade}
                        />

                        <Select
                            label="Tipo de Sala:"
                            options={roomTypeOptions}
                            value={roomData.tipoSala}
                            onChange={(value) => updateRoomData({ tipoSala: value })}
                            placeholder="Selecione o tipo"
                            bgColor="bg-[#F9F8F3]"
                            error={Boolean(errors.tipoSala)}
                            errorMessage={errors.tipoSala}
                        />

                        <div className="flex flex-row gap-4 w-full">
                            <Input
                                label="Rua/Complemento"
                                placeholder="..."
                                value={roomData.ruaComplemento}
                                onChange={(e) => updateRoomData({ ruaComplemento: e.target.value })}
                                containerClassName="flex-1"
                                bgColor="bg-[#F9F8F3]"
                                error={Boolean(errors.ruaComplemento)}
                                errorMessage={errors.ruaComplemento}
                            />
                            <Input
                                label="Bairro"
                                placeholder="..."
                                value={roomData.bairro}
                                onChange={(e) => updateRoomData({ bairro: e.target.value })}
                                containerClassName="flex-1"
                                bgColor="bg-[#F9F8F3]"
                                error={Boolean(errors.bairro)}
                                errorMessage={errors.bairro}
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
                                error={Boolean(errors.cidade)}
                                errorMessage={errors.cidade}
                            />
                            <Input
                                label="Valor / Hora"
                                placeholder="R$ 0,00"
                                value={roomData.valor}
                                onChange={(e) => updateRoomData({ valor: maskCurrency(e.target.value) })}
                                containerClassName="flex-1"
                                bgColor="bg-[#F9F8F3]"
                                error={Boolean(errors.valor)}
                                errorMessage={errors.valor}
                            />
                        </div>

                        <Input
                            label="URL do mapa"
                            placeholder="https://maps.google.com/..."
                            value={roomData.mapaUrl}
                            onChange={(e) => updateRoomData({ mapaUrl: e.target.value })}
                            bgColor="bg-[#F9F8F3]"
                            error={Boolean(errors.mapaUrl)}
                            errorMessage={errors.mapaUrl}
                        />

                        <div className="flex flex-col gap-2">
                            <label className="text-[#333333] font-medium text-sm ml-4 text-left">
                                Imagem principal da sala
                            </label>
                            <div className={`rounded-[30px] border-2 bg-[#F9F8F3] px-5 py-4 ${errors.imagemSala ? "border-red-500" : "border-transparent"}`}>
                                <input
                                    type="file"
                                    accept="image/png,image/jpeg,image/webp"
                                    onChange={(event) => setImagemSala(event.target.files?.[0] ?? null)}
                                    className="w-full text-sm text-[#5C5148] file:mr-4 file:rounded-full file:border-0 file:bg-[#D38E6B] file:px-4 file:py-2 file:text-white file:cursor-pointer"
                                />
                            </div>
                            {errors.imagemSala && (
                                <span className="text-red-500 text-xs ml-4 text-left">{errors.imagemSala}</span>
                            )}
                        </div>
                    </div>

                    <div className="flex flex-col gap-4 mt-2">
                        <div className="h-px bg-[#EAE5D9] w-full" />

                        <Button
                            text={isSubmitting ? "Cadastrando..." : "Finalizar Cadastro"}
                            onClick={() => void handleCreateRoom()}
                            width="w-full"
                            disabled={isSubmitting}
                        />
                    </div>
                </Card>

                <div className="flex-1 w-full max-w-[500px] flex flex-col gap-6">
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
                                onChange={(event) => setTempResource((prev) => ({ ...prev, nome: event.target.value }))}
                                className="py-2 px-3 text-sm"
                            />
                            <div className="flex gap-4">
                                <Input
                                    label="Quantidade:"
                                    value={tempResource.quantidade}
                                    onChange={(event) => setTempResource((prev) => ({ ...prev, quantidade: clearMask(event.target.value) }))}
                                    containerClassName="flex-1"
                                    className="py-2 px-3 text-sm"
                                />
                                <Input
                                    label="Valor Unitario:"
                                    value={tempResource.valor}
                                    onChange={(event) => setTempResource((prev) => ({ ...prev, valor: maskCurrency(event.target.value) }))}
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
                        <Card className="flex flex-col gap-4 p-6 sm:p-8 w-full animate-in fade-in duration-300" bgColor="bg-[#F2F2F2]" shadow="shadow-md">
                            <h2 className="text-2xl font-bold text-center text-black mb-4">Recursos Atuais</h2>

                            {errors.recursos && (
                                <div className="rounded-[1.2rem] border border-[#d08a7a] bg-[#fff0eb] px-4 py-3 text-sm text-[#8f452f]">
                                    {errors.recursos}
                                </div>
                            )}

                            {resourceFeedback && (
                                <div className="rounded-[1.2rem] border border-[#d6c5b9] bg-[#f8f1eb] px-4 py-3 text-sm text-[#7a5d4a]">
                                    {resourceFeedback}
                                </div>
                            )}

                            <div className="grid grid-cols-[1.5fr_1fr_1fr] gap-4 mb-2 text-sm font-bold text-black px-2">
                                <div>Recurso</div>
                                <div className="text-center">Valor</div>
                                <div className="text-center">Qnt</div>
                            </div>

                            <div className="flex flex-col gap-3 max-h-[400px] overflow-y-auto pr-2 scrollbar-hide">
                                {resources.map((resource, index) => (
                                    <div
                                        key={resource.id}
                                        className={`grid grid-cols-[1.5fr_1fr_1fr] gap-3 items-center p-2 rounded-lg transition-colors ${resource.enabled ? "bg-[#D38E6B]/10" : "opacity-60"}`}
                                    >
                                        <Checkbox
                                            label={resource.nome}
                                            id={resource.id}
                                            className="text-xs sm:text-sm font-semibold"
                                            checked={resource.enabled}
                                            onChange={(checked) => updateResource(index, { enabled: checked })}
                                        />
                                        <input
                                            className="w-full py-1 px-2 border-b border-gray-300 bg-transparent text-center text-sm focus:outline-none focus:border-[#D38E6B]"
                                            value={resource.valor}
                                            onChange={(event) => updateResource(index, { valor: maskCurrency(event.target.value) })}
                                            disabled={!resource.enabled}
                                        />
                                        <input
                                            className="w-full py-1 px-2 border-b border-gray-300 bg-transparent text-center text-sm focus:outline-none focus:border-[#D38E6B]"
                                            value={resource.quantidade}
                                            onChange={(event) => updateResource(index, { quantidade: clearMask(event.target.value) })}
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

                            <div className="h-px bg-gray-300 w-full mt-2" />

                            <div className="flex flex-col min-[400px]:flex-row justify-between gap-4 mt-2">
                                <Button
                                    text="Salvar Alteracoes"
                                    width="w-full min-[400px]:w-1/2"
                                    className="text-xs py-2"
                                    bgColor="bg-[#D38E6B]"
                                    onClick={saveResourceChanges}
                                />
                                <Button
                                    text="Voltar"
                                    width="w-full min-[400px]:w-1/2"
                                    className="text-xs py-2"
                                    bgColor="bg-[#8F5E45]"
                                    onClick={restoreSavedResources}
                                />
                            </div>
                        </Card>
                    )}
                </div>
            </div>
        </div>
    );
};

export default CreateRoom;
