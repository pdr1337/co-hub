import React from 'react';
import Card from '../components/Card';
import Button from '../components/Button';
import stayData from '../features/checkout/data/stayData.json';

const EndStay: React.FC = () => {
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
          <h1 className="text-3xl font-bold tracking-tight text-stone-800 text-center">
            Minha Reserva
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
          <Button 
            text="Solicitar encerramento" 
            bgColor="bg-[#C88A68] hover:bg-[#B57C5D]"
            textColor="text-white"
            className="text-xl font-bold py-4 shadow-lg hover:shadow-xl transition-all duration-300 w-full rounded-2xl transform hover:-translate-y-1"
            onClick={() => console.log('Encerramento solicitado')}
          />
        </div>
      </Card>
    </div>
  );
};

export default EndStay;
