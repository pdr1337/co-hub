import React from 'react';
import { useNavigate, useLocation } from 'react-router-dom';
import Card from '../components/Card';
import Button from '../components/Button';
import stayDataFallback from '../features/checkout/data/stayData.json';
import { Receipt } from 'lucide-react';

const EndStay: React.FC = () => {
  const navigate = useNavigate();
  const location = useLocation();
  const stayData = location.state?.stayData || stayDataFallback;
  const checkoutData = location.state?.checkoutData;
  const reservaId = location.state?.reservaId;

  const handleGenerateReceipt = () => {
    navigate('/checkout', { state: { checkoutData, stayData, reservaId } });
  };

  return (
    <div className="min-h-screen bg-stone-100 flex items-center justify-center p-6">
      <Card 
        className="w-full max-w-lg p-10 flex flex-col items-center border border-stone-200/60 relative overflow-hidden"
        bgColor="bg-white"
        shadow="shadow-2xl"
        rounded="rounded-3xl"
      >
        {/* Decorative header accent */}
        <div className="absolute top-0 w-full h-2 bg-[#C88A68]" />

        <div className="flex flex-col items-center mb-8">
          <h1 className="text-3xl font-bold tracking-widest text-[#1A1A1A] text-center">
            ENCERRAR ESTADIA
          </h1>
        </div>

        <div className="w-full h-px bg-stone-100 mb-8" />

        <div className="w-full flex flex-col gap-5 text-stone-700">
          <div className="flex items-center bg-stone-50 p-4 rounded-2xl border border-stone-100 transition-colors hover:bg-stone-100">
            <div className="flex flex-col">
              <span className="text-xs font-semibold text-stone-400 uppercase tracking-wider">Espaço</span>
              <span className="text-lg font-semibold text-stone-800">{stayData.roomName}</span>
            </div>
          </div>

          <div className="flex items-center bg-stone-50 p-4 rounded-2xl border border-stone-100 transition-colors hover:bg-stone-100">
            <div className="flex flex-col">
              <span className="text-xs font-semibold text-stone-400 uppercase tracking-wider">Horário Reservado</span>
              <span className="text-lg font-semibold text-stone-800">{stayData.reservationTime}</span>
            </div>
          </div>
        </div>

        <div className="w-full mt-10">
          <button 
            onClick={handleGenerateReceipt}
            className="w-full flex items-center justify-center gap-2 bg-[#B96A39] hover:bg-[#A3592D] text-white transition-all shadow-md hover:shadow-lg rounded-xl py-4 font-bold text-lg uppercase tracking-widest transform hover:-translate-y-1"
          >
            <Receipt size={20} />
            GERAR CUPOM FISCAL
          </button>
        </div>
      </Card>
    </div>
  );
};

export default EndStay;
