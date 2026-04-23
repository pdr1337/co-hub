import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import Card from '../../../components/Card';
import Input from '../../../components/Input';
import Select from '../../../components/Select';
import Button from '../../../components/Button';

const PayCardView: React.FC = () => {
  const navigate = useNavigate();

  const [formData, setFormData] = useState({
    nome: '',
    numeroCartao: '',
    validade: '',
    cvv: '',
    pais: '',
    endereco: '',
    complemento: '',
    cidade: '',
    estado: '',
    cep: '',
    email: '',
  });

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const { name, value } = e.target;
    setFormData(prev => ({ ...prev, [name]: value }));
  };

  const handleSelectChange = (field: string) => (value: string) => {
    setFormData(prev => ({ ...prev, [field]: value }));
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    // Proceed with payment mock logic, then go to somewhere or show success
    console.log('Payment data:', formData);
    alert('Pagamento processado com sucesso!');
    navigate('/dashboard'); // or wherever user should go
  };

  const countryOptions = [
    { key: 'BR', value: 'Brasil' },
    { key: 'US', value: 'Estados Unidos' },
    { key: 'PT', value: 'Portugal' },
  ];

  return (
    <div className="min-h-screen bg-stone-100 flex items-center justify-center p-6 py-12">
      <Card 
        className="w-full max-w-2xl p-8 sm:p-12 flex flex-col items-center border border-stone-200/60 relative overflow-hidden"
        bgColor="bg-[#FDFCF8]"
        shadow="shadow-2xl"
        rounded="rounded-3xl"
      >
        {/* Decorative header accent */}
        <div className="absolute top-0 w-full h-2 bg-[#1A1F71]" />

        <div className="flex flex-col items-center w-full mb-8">
          <div className="w-16 h-16 bg-[#1A1F71]/10 rounded-full flex items-center justify-center mb-4">
             <svg xmlns="http://www.w3.org/2000/svg" className="h-8 w-8 text-[#1A1F71]" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 10h18M7 15h1m4 0h1m-7 4h12a3 3 0 003-3V8a3 3 0 00-3-3H6a3 3 0 00-3 3v8a3 3 0 003 3z" />
             </svg>
          </div>
          <h1 className="text-3xl font-bold tracking-tight text-stone-800 text-center">
            Pagar com Cartão
          </h1>
          <p className="text-stone-500 mt-2 text-center text-sm">
            Insira os dados do seu cartão para finalizar a reserva
          </p>
        </div>

        <form onSubmit={handleSubmit} className="w-full flex flex-col gap-8">
          
          {/* Credit Card Info Section */}
          <div className="flex flex-col gap-4">
            <h2 className="text-lg font-bold text-stone-700 border-b border-stone-200 pb-2">
              Informações do Cartão de Crédito
            </h2>
            <Input 
              label="Nome impresso no cartão" 
              name="nome"
              placeholder="Ex: JOAO B SILVA"
              value={formData.nome}
              onChange={handleInputChange}
            />
            <Input 
              label="Número do Cartão" 
              name="numeroCartao"
              placeholder="0000 0000 0000 0000"
              value={formData.numeroCartao}
              onChange={handleInputChange}
            />
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <Input 
                label="Validade do Cartão" 
                name="validade"
                placeholder="MM/AA"
                value={formData.validade}
                onChange={handleInputChange}
              />
              <Input 
                label="Código de Segurança" 
                name="cvv"
                type="password"
                placeholder="123"
                value={formData.cvv}
                onChange={handleInputChange}
              />
            </div>
          </div>

          {/* Billing Address Section */}
          <div className="flex flex-col gap-4">
            <h2 className="text-lg font-bold text-stone-700 border-b border-stone-200 pb-2">
              Endereço de Cobrança
            </h2>
            <Select 
              label="País" 
              name="pais"
              options={countryOptions}
              value={formData.pais}
              onChange={handleSelectChange('pais')}
            />
            <Input 
              label="Endereço" 
              name="endereco"
              placeholder="Rua, Avenida, etc."
              value={formData.endereco}
              onChange={handleInputChange}
            />
            <Input 
              label="Complemento" 
              name="complemento"
              placeholder="Apto, Bloco, etc."
              value={formData.complemento}
              onChange={handleInputChange}
            />
            <Input 
              label="Cidade" 
              name="cidade"
              placeholder="Sua cidade"
              value={formData.cidade}
              onChange={handleInputChange}
            />
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <Input 
                label="Estado" 
                name="estado"
                placeholder="Ex: SP"
                value={formData.estado}
                onChange={handleInputChange}
              />
              <Input 
                label="CEP" 
                name="cep"
                placeholder="00000-000"
                value={formData.cep}
                onChange={handleInputChange}
              />
            </div>
          </div>

          {/* Contact Info Section */}
          <div className="flex flex-col gap-4">
            <h2 className="text-lg font-bold text-stone-700 border-b border-stone-200 pb-2">
              Informação de Contato
            </h2>
            <Input 
              label="Email" 
              name="email"
              type="email"
              placeholder="seuemail@exemplo.com"
              value={formData.email}
              onChange={handleInputChange}
            />
          </div>

          <div className="w-full mt-6 pt-4 border-t border-stone-200">
            <Button 
              type="submit"
              text="Pagar agora" 
              bgColor="bg-[#C88A68] hover:bg-[#B57C5D]"
              textColor="text-white"
              className="text-xl font-bold py-4 shadow-lg hover:shadow-xl transition-all duration-300 w-full rounded-[40px] transform hover:-translate-y-1"
            />
          </div>
          
        </form>
      </Card>
    </div>
  );
};

export default PayCardView;
