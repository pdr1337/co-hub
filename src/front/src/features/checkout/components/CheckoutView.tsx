import React from 'react';
import { useNavigate, useLocation } from 'react-router-dom';
import Card from '../../../components/Card';
import checkoutDataFallback from '../data/checkoutData.json';

const CheckoutView: React.FC = () => {
  const navigate = useNavigate();
  const location = useLocation();
  const checkoutData = location.state?.checkoutData || checkoutDataFallback;
  const stayData = location.state?.stayData;
  const reservaId = location.state?.reservaId;
  const formatCurrency = (value: number) => {
    return `R$${value.toFixed(2).replace('.', ',')}`;
  };

  return (
    <div className="min-h-screen bg-stone-100 flex items-center justify-center p-6">
      <Card 
        className="w-full max-w-lg p-8 sm:p-12 flex flex-col items-center border border-stone-200/50 shadow-2xl relative overflow-hidden"
        bgColor="bg-[#FDFCF8]" 
        rounded="rounded-3xl"
      >
        <h1 className="text-3xl font-bold tracking-widest text-[#1A1A1A] text-center mb-8">
          CHECKOUT
        </h1>

        <div className="w-full bg-white rounded-2xl p-6 sm:p-8 shadow-sm border border-stone-100 mb-8 flex flex-col gap-4">
          <div className="flex justify-between items-center py-1">
            <span className="text-stone-500 text-sm font-medium uppercase tracking-wider">Duração</span>
            <span className="font-semibold text-stone-800">{checkoutData.duration}</span>
          </div>
          
          <div className="flex justify-between items-center py-1">
            <span className="text-stone-500 text-sm font-medium uppercase tracking-wider">Valor da estadia</span>
            <span className="font-semibold text-stone-800">{formatCurrency(checkoutData.stayValue)}</span>
          </div>

          <div className="flex justify-between items-center py-1">
            <span className="text-stone-500 text-sm font-medium uppercase tracking-wider">Taxa Extra</span>
            <span className="font-semibold text-stone-800">{formatCurrency(checkoutData.extraFee)}</span>
          </div>

          <div className="h-px w-full bg-stone-100 my-2" />

          <div className="pt-1 pb-1">
            <span className="text-stone-400 text-xs font-bold uppercase tracking-widest">Serviços contratados</span>
          </div>
          
          <div className="flex flex-col gap-2 pl-4 border-l-2 border-stone-200">
            {checkoutData.services.map((service, idx) => (
               <div key={idx} className="flex justify-between items-center">
                <span className="text-stone-600 font-medium">{service.name}</span>
                <span className="font-semibold text-stone-800">{formatCurrency(service.price)}</span>
              </div>
            ))}
          </div>
        </div>

        {/* Total Highlight */}
        <div className="w-full bg-[#FAF0EA] rounded-2xl p-6 flex justify-between items-center mb-8 border border-[#E8D6CC]">
          <span className="font-bold text-stone-600 uppercase tracking-widest text-sm">Total a pagar</span>
          <span className="font-black text-3xl text-[#B96A39]">{formatCurrency(checkoutData.total)}</span>
        </div>

        {/* Payment Methods */}
        <div className="w-full flex flex-col gap-4 mt-2">
          <div className="flex items-center gap-4 mb-2">
            <div className="h-px flex-1 bg-stone-200" />
            <span className="font-bold text-lg text-black">Método de pagamento</span>
            <div className="h-px flex-1 bg-stone-200" />
          </div>
          
          <div className="flex flex-col gap-3">
            {/* Cartão Button */}
            <button 
              onClick={() => navigate('/checkout/card', { state: { checkoutData, stayData, reservaId } })}
              className="w-full bg-white border-2 border-stone-100 hover:border-[#C67E51] transition-all transform hover:-translate-y-1 shadow-sm hover:shadow-md rounded-xl flex items-center justify-between p-4 group"
            >
              <span className="text-stone-700 font-bold group-hover:text-[#C67E51] transition-colors">Pague com Cartão</span>
              <div className="flex items-center gap-1.5 hidden sm:flex">
                <div className="bg-stone-50 border border-stone-200 px-2 py-1 rounded-[6px] flex items-center justify-center h-8">
                  <span className="text-[#1A1F71] font-black italic text-[10px] leading-none">VISA</span>
                </div>
                <div className="bg-stone-50 border border-stone-200 px-2 py-1 rounded-[6px] flex items-center justify-center h-8 relative w-10">
                  <div className="w-4 h-4 rounded-full bg-[#EB001B] absolute left-1.5 opacity-90 z-10 mix-blend-multiply"></div>
                  <div className="w-4 h-4 rounded-full bg-[#F79E1B] absolute right-1.5 opacity-90 mix-blend-multiply"></div>
                </div>
              </div>
            </button>

            {/* Pix Button */}
            <button 
              onClick={() => navigate('/checkout/pix', { state: { checkoutData, stayData, reservaId } })}
              className="w-full bg-[#32BCA4] hover:bg-[#2A9D89] transition-all transform hover:-translate-y-1 shadow-md hover:shadow-lg rounded-xl flex items-center justify-between p-4 group"
            >
              <span className="text-white font-bold text-lg">Pague com Pix</span>
              <div className="flex items-center justify-center bg-white/20 p-2 rounded-lg">
                <svg viewBox="0 0 24 24" className="w-6 h-6 text-white" fill="currentColor" xmlns="http://www.w3.org/2000/svg">
                  <path d="M5.283 18.36a3.505 3.505 0 0 0 2.493-1.032l3.6-3.6a.684.684 0 0 1 .946 0l3.613 3.613a3.504 3.504 0 0 0 2.493 1.032h.71l-4.56 4.56a3.647 3.647 0 0 1-5.156 0L4.85 18.36ZM18.428 5.627a3.505 3.505 0 0 0-2.493 1.032l-3.613 3.614a.67.67 0 0 1-.946 0l-3.6-3.6A3.505 3.505 0 0 0 5.283 5.64h-.434l4.573-4.572a3.646 3.646 0 0 1 5.156 0l4.559 4.559ZM1.068 9.422 3.79 6.699h1.492a2.483 2.483 0 0 1 1.744.722l3.6 3.6a1.73 1.73 0 0 0 2.443 0l3.614-3.613a2.482 2.482 0 0 1 1.744-.723h1.767l2.737 2.737a3.646 3.646 0 0 1 0 5.156l-2.736 2.736h-1.768a2.482 2.482 0 0 1-1.744-.722l-3.613-3.613a1.77 1.77 0 0 0-2.444 0l-3.6 3.6a2.483 2.483 0 0 1-1.744.722H3.791l-2.723-2.723a3.646 3.646 0 0 1 0-5.156"/>
                </svg>
              </div>
            </button>
          </div>
        </div>
      </Card>
    </div>
  );
};

export default CheckoutView;
