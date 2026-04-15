import { useParams } from "react-router-dom";
import ViewRoom from "../features/agendamentoDeSalas/components/viewRoom";
import testResources from "../features/gerenciamentoRecursos/data/testResources.json";

export default function Room() {
    const { id } = useParams<{ id: string }>();

    const foundResource = testResources.find(r => r?.id?.toString() === id);

    if (!foundResource) {
        return (
            <div className="flex flex-col items-center justify-center min-h-screen bg-gray-50">
                <h2 className="text-3xl font-bold text-gray-800 mb-4">Sala não encontrada</h2>
                <p className="text-gray-500">A sala que você buscou não existe ou foi removida.</p>
            </div>
        );
    }

    const roomData = {
        nome: foundResource.nome,
        endereco: `${foundResource.rua} - ${foundResource.bairro}, ${foundResource.cidade}`,
        valor: foundResource.valor
    };

    return (
        <div className="w-full">
            <ViewRoom room={roomData} />
        </div>
    );
}
