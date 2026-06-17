import React, { useState } from 'react';
import { useNavigate, useLocation } from 'react-router-dom';
import Card from '../../../components/Card';
import Input from '../../../components/Input';
import Button from '../../../components/Button';
import checkoutDataFallback from '../data/checkoutData.json';
import stayDataFallback from '../data/stayData.json';
import { createPagamentoRequest } from '../../../services/pagamento';

const PayPixView: React.FC = () => {
  const navigate = useNavigate();
  const location = useLocation();
  
  const checkoutData = location.state?.checkoutData || checkoutDataFallback;
  const stayData = location.state?.stayData || stayDataFallback;
  const reservaId = location.state?.reservaId || null;

  const [loading, setLoading] = useState(false);
  const [erro, setErro] = useState<string | null>(null);
  const pixCode = "00020126420014br.gov.bcb.pix0120exemplo@plf.com.br520400005303986540510.005802BR5915Plf Coworking BR6009SAO PAULO62140510D7R9Z5A9X26304ED2A";

  const handleCopy = () => {
    navigator.clipboard.writeText(pixCode);
    alert('Código Pix copiado para a área de transferência!');
  };

  const handleFinish = async () => {
    setErro(null);
    setLoading(true);

    try {
      const resultado = await createPagamentoRequest({
        metodo: 'PIX',
        valor: checkoutData.total,
        reservaId: null, // Backend espera Long, mas temos UUID. Mantido nulo temporariamente.
      });
      navigate('/cupom-fiscal', {
        state: {
          pagamento: resultado,
          checkout: checkoutData,
          estadia: stayData,
        },
      });
    } catch {
      setErro('Erro ao processar pagamento. Tente novamente.');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-stone-100 flex items-center justify-center p-6 py-12">
      <Card 
        className="w-full max-w-lg p-10 flex flex-col items-center border border-stone-200/60 relative overflow-hidden"
        bgColor="bg-[#FDFCF8]"
        shadow="shadow-2xl"
        rounded="rounded-3xl"
      >
        {/* Decorative header accent */}
        <div className="absolute top-0 w-full h-2 bg-[#32BCA4]" />

        <div className="flex items-center justify-center gap-3 w-full mb-8">
          <div className="w-12 h-12 bg-[#32BCA4]/10 rounded-full flex items-center justify-center text-[#32BCA4]">
            <svg viewBox="0 0 24 24" className="w-6 h-6" fill="currentColor" xmlns="http://www.w3.org/2000/svg">
              <path d="M5.283 18.36a3.505 3.505 0 0 0 2.493-1.032l3.6-3.6a.684.684 0 0 1 .946 0l3.613 3.613a3.504 3.504 0 0 0 2.493 1.032h.71l-4.56 4.56a3.647 3.647 0 0 1-5.156 0L4.85 18.36ZM18.428 5.627a3.505 3.505 0 0 0-2.493 1.032l-3.613 3.614a.67.67 0 0 1-.946 0l-3.6-3.6A3.505 3.505 0 0 0 5.283 5.64h-.434l4.573-4.572a3.646 3.646 0 0 1 5.156 0l4.559 4.559ZM1.068 9.422 3.79 6.699h1.492a2.483 2.483 0 0 1 1.744.722l3.6 3.6a1.73 1.73 0 0 0 2.443 0l3.614-3.613a2.482 2.482 0 0 1 1.744-.723h1.767l2.737 2.737a3.646 3.646 0 0 1 0 5.156l-2.736 2.736h-1.768a2.482 2.482 0 0 1-1.744-.722l-3.613-3.613a1.77 1.77 0 0 0-2.444 0l-3.6 3.6a2.483 2.483 0 0 1-1.744.722H3.791l-2.723-2.723a3.646 3.646 0 0 1 0-5.156"/>
            </svg>
          </div>
          <h1 className="text-2xl font-bold text-stone-700">Pague com Pix</h1>
        </div>

        <div className="bg-white border-2 border-stone-100 rounded-2xl p-6 mb-6 shadow-sm flex flex-col items-center w-full">
          <div className="w-48 h-48 sm:w-56 sm:h-56 rounded-xl overflow-hidden mb-4 border border-stone-100 bg-white">
            {/* The generated QR code image is loaded here */}
            <img 
              src="/pix_qr_code.png" 
              alt="QR Code do Pix" 
              className="w-full h-full object-cover mix-blend-multiply"
            />
          </div>
          <p className="text-stone-600 text-sm md:text-base text-center font-medium">
            Escaneie o QR Code ou copie o código abaixo e cole no aplicativo do seu banco
          </p>
        </div>

        <div className="flex w-full mb-8 relative">
          <Input 
            label="Código Pix" 
            name="pixCode"
            value={pixCode}
            containerClassName="w-full"
            className="pr-14 truncate"
            // Make read-only without the standard disabled styling
            onChange={() => {}}
          />
          <button 
            type="button"
            onClick={handleCopy}
            className="absolute right-3 bottom-2 top-8 text-[#32BCA4] hover:text-[#2A9D89] p-2 rounded-lg transition-colors focus:bg-[#32BCA4]/10"
            title="Copiar código"
          >
            <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8 16H6a2 2 0 01-2-2V6a2 2 0 012-2h8a2 2 0 012 2v2m-6 12h8a2 2 0 002-2v-8a2 2 0 00-2-2h-8a2 2 0 00-2 2v8a2 2 0 002 2z" />
            </svg>
          </button>
        </div>

        <div className="w-full">
          {erro && <p className="text-red-500 text-sm text-center mb-4">{erro}</p>}
          <Button 
            text={loading ? 'Processando...' : 'Já realizei o pagamento'} 
            bgColor="bg-[#32BCA4] hover:bg-[#2A9D89]"
            textColor="text-white"
            onClick={handleFinish}
            disabled={loading}
            className="text-lg font-bold py-4 shadow-lg hover:shadow-xl transition-all duration-300 w-full rounded-[40px] transform hover:-translate-y-1"
          />
        </div>
      </Card>
    </div>
  );
};

export default PayPixView;
