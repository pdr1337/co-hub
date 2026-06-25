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

const formatMetodo = (metodo: string) => {
  if (metodo === 'PIX') return 'Pix';
  if (metodo === 'CARTAO') return 'Cartão';
  return metodo;
};

const formatStatus = (status: string) => {
  if (status === 'APPROVED') return 'Pagamento aprovado';
  if (status === 'PENDING') return 'Pagamento pendente';
  if (status === 'REJECTED') return 'Pagamento recusado';
  return `Status ${status.toLowerCase()}`;
};

const statusStyles: Record<string, string> = {
  APPROVED: 'bg-emerald-100 text-emerald-700 border border-emerald-200',
  PENDING: 'bg-amber-100 text-amber-700 border border-amber-200',
  REJECTED: 'bg-red-100 text-red-700 border border-red-200',
};

const CupomFiscalView: React.FC = () => {
  const navigate = useNavigate();
  const location = useLocation();
  const state = location.state as CupomFiscalState | null;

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
  const codigoConfirmacao = (pagamento.mercadoPagoPaymentId || pagamento.id).substring(0, 8).toUpperCase();
  const dataHora = new Date().toLocaleString('pt-BR');
  const isPendingPix = pagamento.status === 'PENDING' && pagamento.metodo === 'PIX';
  const statusClassName = statusStyles[pagamento.status] ?? 'bg-stone-100 text-stone-700 border border-stone-200';

  const handleCopyPix = async () => {
    if (!pagamento.pixQrCode) return;
    await navigator.clipboard.writeText(pagamento.pixQrCode);
  };

  return (
    <div className="min-h-screen bg-stone-100 flex items-center justify-center p-6 py-12">
      <Card
        className="w-full max-w-2xl p-8 sm:p-12 flex flex-col items-center border border-stone-200/60 relative overflow-hidden"
        bgColor="bg-[#FDFCF8]"
        shadow="shadow-2xl"
        rounded="rounded-3xl"
      >
        <div className={`absolute top-0 w-full h-2 ${pagamento.status === 'APPROVED' ? 'bg-[#32BCA4]' : 'bg-[#D9A441]'}`} />

        <div className="flex flex-col items-center mb-8">
          <h1 className="text-3xl font-bold tracking-tight text-stone-800 text-center">
            Cupom Fiscal
          </h1>
          <p className="text-stone-500 mt-2 text-center text-sm">
            {formatStatus(pagamento.status)}
          </p>
          <span className={`mt-4 rounded-full px-4 py-1 text-xs font-bold uppercase tracking-wider ${statusClassName}`}>
            {pagamento.status}
          </span>
          <span className="mt-4 text-xs font-semibold text-stone-400 uppercase tracking-wider">
            Código de confirmação
          </span>
          <span className="text-lg font-bold text-[#B96A39] tracking-widest">
            {codigoConfirmacao}
          </span>
        </div>

        {isPendingPix && (
          <div className="w-full mb-8 rounded-2xl border border-amber-200 bg-amber-50 p-5">
            <h2 className="text-lg font-bold text-amber-800">Pix aguardando pagamento</h2>
            <p className="mt-2 text-sm text-amber-700">
              Escaneie QR Code ou copie código Pix. Após pagamento, Mercado Pago confirma transação.
            </p>

            {pagamento.pixQrCodeBase64 && (
              <div className="mt-5 flex justify-center">
                <img
                  src={pagamento.pixQrCodeBase64}
                  alt="QR Code Pix"
                  className="h-56 w-56 rounded-2xl border border-amber-200 bg-white p-3"
                />
              </div>
            )}

            {pagamento.pixQrCode && (
              <div className="mt-5">
                <label className="text-xs font-semibold uppercase tracking-wider text-amber-800">
                  Código Pix
                </label>
                <div className="mt-2 rounded-2xl border border-amber-200 bg-white p-4">
                  <p className="break-all text-sm text-stone-700">{pagamento.pixQrCode}</p>
                </div>
                <Button
                  text="Copiar código Pix"
                  bgColor="bg-[#D9A441] hover:bg-[#C08D24]"
                  textColor="text-white"
                  className="mt-3 w-full rounded-2xl py-3 font-bold"
                  onClick={() => void handleCopyPix()}
                />
              </div>
            )}
          </div>
        )}

        <div className="w-full h-px bg-stone-100 mb-8" />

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

        <div className="w-full bg-[#FAF0EA] rounded-2xl p-6 flex justify-between items-center mb-8 border border-[#E8D6CC]">
          <span className="font-bold text-stone-600 uppercase tracking-widest text-sm">
            {pagamento.status === 'APPROVED' ? 'Total pago' : 'Total da cobrança'}
          </span>
          <span className="font-black text-3xl text-[#B96A39]">{formatCurrency(checkout.total)}</span>
        </div>

        <div className="w-full flex flex-col gap-4 mb-8">
          <div className="flex justify-between items-center">
            <span className="text-stone-500 text-sm font-medium uppercase tracking-wider">Método de pagamento</span>
            <span className="font-semibold text-stone-800">{formatMetodo(pagamento.metodo)}</span>
          </div>
          <div className="flex justify-between items-center">
            <span className="text-stone-500 text-sm font-medium uppercase tracking-wider">Detalhe do status</span>
            <span className="font-semibold text-stone-800 text-right">{pagamento.statusDetail || '-'}</span>
          </div>
          <div className="flex justify-between items-center">
            <span className="text-stone-500 text-sm font-medium uppercase tracking-wider">ID Mercado Pago</span>
            <span className="font-semibold text-stone-800 text-right">{pagamento.mercadoPagoPaymentId || '-'}</span>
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
