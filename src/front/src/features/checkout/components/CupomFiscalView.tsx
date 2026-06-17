import React from 'react';
import { useLocation, useNavigate } from 'react-router-dom';
import Card from '../../../components/Card';
import Button from '../../../components/Button';
import type { Pagamento } from '../../../types/pagamento';

interface CheckoutResumo {
  duration: string;
  stayValue: number;
  extraFee: number;
  pendenciaReasons?: string[];
  services: { name: string; price: number }[];
  total: number;
}

interface EstadiaResumo {
  roomName: string;
  reservationTime: string;
}

interface CupomFiscalState {
  pagamento: Pagamento;
  checkout: CheckoutResumo;
  estadia: EstadiaResumo;
}

const formatCurrency = (value: number) =>
  `R$${value.toFixed(2).replace('.', ',')}`;

const formatMetodo = (metodo: string) =>
  metodo === 'CARTAO' ? 'Cartão de Crédito' : 'Pix';

const CupomFiscalView: React.FC = () => {
  const navigate = useNavigate();
  const location = useLocation();
  const state = location.state as CupomFiscalState | null;

  // Quando o usuario acessa /cupom-fiscal direto pela URL (sem passar pelo
  // pagamento), nao ha dados no state. Mostra um aviso amigavel em vez de quebrar.
  if (!state) {
    return (
      <div className="min-h-screen bg-stone-100 flex items-center justify-center p-6">
        <Card
          className="w-full max-w-lg p-10 flex flex-col items-center gap-6 border border-stone-200/60"
          bgColor="bg-white"
          shadow="shadow-2xl"
          rounded="rounded-3xl"
        >
          <h1 className="text-2xl font-bold text-stone-800 text-center">
            Comprovante não disponível
          </h1>
          <p className="text-stone-500 text-center text-sm">
            Não encontramos os dados deste comprovante. Realize um pagamento para
            gerar o cupom fiscal.
          </p>
          <Button
            text="Voltar para o início"
            bgColor="bg-[#C88A68] hover:bg-[#B57C5D]"
            textColor="text-white"
            className="text-lg font-bold py-4 w-full rounded-2xl"
            onClick={() => navigate('/home')}
          />
        </Card>
      </div>
    );
  }

  const { pagamento, checkout, estadia } = state;
  const codigoConfirmacao = pagamento.id.substring(0, 8).toUpperCase();
  const dataHora = new Date().toLocaleString('pt-BR');

  return (
    <div className="min-h-screen bg-stone-100 flex items-center justify-center p-6 py-12">
      <Card
        className="w-full max-w-lg p-8 sm:p-12 flex flex-col items-center border border-stone-200/60 relative overflow-hidden"
        bgColor="bg-[#FDFCF8]"
        shadow="shadow-2xl"
        rounded="rounded-3xl"
      >
        {/* Faixa decorativa no topo */}
        <div className="absolute top-0 w-full h-2 bg-[#C88A68]" />

        <div className="flex flex-col items-center mb-8">
          <h1 className="text-3xl font-bold tracking-tight text-stone-800 text-center">
            Cupom Fiscal
          </h1>
          <p className="text-stone-500 mt-2 text-center text-sm">
            Pagamento realizado com sucesso
          </p>
          <span className="mt-4 text-xs font-semibold text-stone-400 uppercase tracking-wider">
            Código de confirmação
          </span>
          <span className="text-lg font-bold text-[#B96A39] tracking-widest">
            {codigoConfirmacao}
          </span>
        </div>

        <div className="w-full h-px bg-stone-100 mb-8" />

        {/* Dados da reserva */}
        <div className="w-full flex flex-col gap-4 mb-8">
          <div className="flex justify-between items-center">
            <span className="text-stone-500 text-sm font-medium uppercase tracking-wider">Espaço</span>
            <span className="font-semibold text-stone-800">{estadia.roomName}</span>
          </div>
          <div className="flex justify-between items-center">
            <span className="text-stone-500 text-sm font-medium uppercase tracking-wider">Horário reservado</span>
            <span className="font-semibold text-stone-800">{estadia.reservationTime}</span>
          </div>
          <div className="flex justify-between items-center">
            <span className="text-stone-500 text-sm font-medium uppercase tracking-wider">Duração</span>
            <span className="font-semibold text-stone-800">{checkout.duration}</span>
          </div>
        </div>

        {/* Detalhamento de valores */}
        <div className="w-full bg-white rounded-2xl p-6 shadow-sm border border-stone-100 mb-8 flex flex-col gap-4">
          <div className="flex justify-between items-center">
            <span className="text-stone-500 text-sm font-medium uppercase tracking-wider">Valor da estadia</span>
            <span className="font-semibold text-stone-800">{formatCurrency(checkout.stayValue)}</span>
          </div>
          <div className="flex justify-between items-center">
            <span className="text-stone-500 text-sm font-medium uppercase tracking-wider">Taxa extra</span>
            <span className="font-semibold text-stone-800">{formatCurrency(checkout.extraFee)}</span>
          </div>
          {checkout.pendenciaReasons && checkout.pendenciaReasons.length > 0 && (
            <div className="flex flex-col gap-1 pl-4 mt-[-8px]">
              {checkout.pendenciaReasons.map((reason, idx) => (
                <span key={idx} className="text-stone-400 text-xs italic">
                  Motivo: {reason}
                </span>
              ))}
            </div>
          )}

          <div className="pt-1">
            <span className="text-stone-400 text-xs font-bold uppercase tracking-widest">Serviços contratados</span>
          </div>
          <div className="flex flex-col gap-2 pl-4 border-l-2 border-stone-200">
            {checkout.services.map((service, idx) => (
              <div key={idx} className="flex justify-between items-center">
                <span className="text-stone-600 font-medium">{service.name}</span>
                <span className="font-semibold text-stone-800">{formatCurrency(service.price)}</span>
              </div>
            ))}
          </div>
        </div>

        {/* Total pago */}
        <div className="w-full bg-[#FAF0EA] rounded-2xl p-6 flex justify-between items-center mb-8 border border-[#E8D6CC]">
          <span className="font-bold text-stone-600 uppercase tracking-widest text-sm">Total pago</span>
          <span className="font-black text-3xl text-[#B96A39]">{formatCurrency(checkout.total)}</span>
        </div>

        {/* Método e data/hora */}
        <div className="w-full flex flex-col gap-4 mb-8">
          <div className="flex justify-between items-center">
            <span className="text-stone-500 text-sm font-medium uppercase tracking-wider">Método de pagamento</span>
            <span className="font-semibold text-stone-800">{formatMetodo(pagamento.metodo)}</span>
          </div>
          <div className="flex justify-between items-center">
            <span className="text-stone-500 text-sm font-medium uppercase tracking-wider">Data e hora</span>
            <span className="font-semibold text-stone-800">{dataHora}</span>
          </div>
        </div>

        <div className="w-full">
          <Button
            text="Voltar para o início"
            bgColor="bg-[#C88A68] hover:bg-[#B57C5D]"
            textColor="text-white"
            className="text-xl font-bold py-4 shadow-lg hover:shadow-xl transition-all duration-300 w-full rounded-2xl transform hover:-translate-y-1"
            onClick={() => navigate('/home')}
          />
        </div>
      </Card>
    </div>
  );
};

export default CupomFiscalView;
