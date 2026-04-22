import { useState, type FormEvent } from "react";
import { useNavigate } from "react-router-dom";
import { Button, Card, Input } from "../../../components";
import { maskCurrency } from "../../../utils/masks";

const RegisterPendingView = () => {
  const navigate = useNavigate();
  const [pendingData, setPendingData] = useState({
    cliente: "",
    descricao: "",
    servicosContratados: "",
    valorAdicional: "",
  });

  const updatePendingData = (newData: Partial<typeof pendingData>) => {
    setPendingData((prev) => ({ ...prev, ...newData }));
  };

  const handleSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    console.log("Pendência registrada:", pendingData);
    navigate("/");
  };

  return (
    <div className="min-h-screen bg-stone-100 flex items-center justify-center p-6">
      <Card
        className="w-full max-w-2xl p-8 sm:p-10 flex flex-col gap-8 border border-stone-200/60"
        bgColor="bg-white"
        shadow="shadow-2xl"
        rounded="rounded-3xl"
      >
        <div className="flex flex-col gap-2 text-center">
          <h1 className="text-3xl font-bold text-stone-800">
            Registrar Pendência
          </h1>
          <p className="text-sm text-stone-500">
            Informe os dados da pendência encontrada no checkout.
          </p>
        </div>

        <form className="flex flex-col gap-5" onSubmit={handleSubmit}>
          <Input
            id="cliente"
            name="cliente"
            label="Cliente"
            placeholder="Nome do cliente"
            value={pendingData.cliente}
            onChange={(event) =>
              updatePendingData({ cliente: event.target.value })
            }
            bgColor="bg-[#F9F8F3]"
          />

          <div className="flex flex-col gap-2 w-full">
            <label
              htmlFor="descricao"
              className="text-[#333333] font-medium text-sm ml-4 text-left"
            >
              Descreva a pendência
            </label>
            <textarea
              id="descricao"
              name="descricao"
              rows={5}
              placeholder="Descreva o que precisa ser resolvido"
              value={pendingData.descricao}
              onChange={(event) =>
                updatePendingData({ descricao: event.target.value })
              }
              className="w-full py-3 px-6 rounded-[24px] border-2 border-transparent bg-[#F9F8F3] focus:outline-none focus:ring-2 focus:ring-[#D38E6B]/20 resize-none transition-all"
            />
          </div>

          <Input
            id="servicosContratados"
            name="servicosContratados"
            label="Serviços contratados"
            placeholder="Ex: Café, impressão, sala extra"
            value={pendingData.servicosContratados}
            onChange={(event) =>
              updatePendingData({ servicosContratados: event.target.value })
            }
            bgColor="bg-[#F9F8F3]"
          />

          <Input
            id="valorAdicional"
            name="valorAdicional"
            label="Valor adicional"
            placeholder="R$ 0,00"
            value={pendingData.valorAdicional}
            onChange={(event) =>
              updatePendingData({
                valorAdicional: maskCurrency(event.target.value),
              })
            }
            bgColor="bg-[#F9F8F3]"
          />

          <Button
            type="submit"
            text="Registrar pendência"
            bgColor="bg-[#C88A68] hover:bg-[#B57C5D]"
            textColor="text-white"
            className="mt-3 text-xl font-bold py-4 rounded-2xl shadow-lg hover:shadow-xl transition-all duration-300"
          />
        </form>
      </Card>
    </div>
  );
};

export default RegisterPendingView;
