import React, { useMemo, useState } from 'react';
import { Payment } from '@mercadopago/sdk-react';
import { useLocation, useNavigate } from 'react-router-dom';
import Card from '../../../components/Card';
import checkoutDataFallback from '../data/checkoutData.json';
import stayDataFallback from '../data/stayData.json';
import { createCheckoutBrickPagamentoRequest } from '../../../services/pagamento';
import type { CheckoutBrickPagamentoPayload } from '../../../types/pagamento';

type PaymentComponentProps = React.ComponentProps<typeof Payment>;
type PaymentSubmitParam = Parameters<NonNullable<PaymentComponentProps['onSubmit']>>[0];
type CheckoutData = typeof checkoutDataFallback;
type CheckoutService = CheckoutData['services'][number];

const BRICK_CUSTOMIZATION: PaymentComponentProps['customization'] = {
  paymentMethods: {
    creditCard: 'all',
    debitCard: 'all',
    bankTransfer: 'all',
    prepaidCard: 'all',
    types: {
      excluded: ['wallet_purchase', 'onboarding_credits', 'ticket', 'atm'],
    },
  },
  visual: {
    hideRedirectionPanel: true,
  },
};

const CheckoutView: React.FC = () => {
  const navigate = useNavigate();
  const location = useLocation();
  const checkoutData = location.state?.checkoutData || checkoutDataFallback;
  const stayData = location.state?.stayData || stayDataFallback;
  const reservaId = location.state?.reservaId ?? null;

  const [brickReady, setBrickReady] = useState(false);
  const [submitting, setSubmitting] = useState(false);
  const [erro, setErro] = useState<string | null>(null);

  const mercadoPagoPublicKey = import.meta.env.VITE_MP_PUBLIC_KEY;

  const initialization = useMemo<PaymentComponentProps['initialization']>(() => ({
    amount: checkoutData.total,
  }), [checkoutData.total]);

  const formatCurrency = (value: number) => `R$${value.toFixed(2).replace('.', ',')}`;

  const buildPayload = (paymentData: PaymentSubmitParam): CheckoutBrickPagamentoPayload => {
    const { formData } = paymentData;

    return {
      token: formData.token ?? null,
      paymentMethodId: formData.payment_method_id,
      issuerId: formData.issuer_id ?? null,
      installments: formData.installments ?? null,
      transactionAmount: formData.transaction_amount,
      description: `Reserva ${stayData.roomName}`,
      reservaId,
      payer: {
        email: formData.payer.email,
        firstName: 'first_name' in formData.payer ? formData.payer.first_name ?? null : null,
        lastName: 'last_name' in formData.payer ? formData.payer.last_name ?? null : null,
        address: 'address' in formData.payer && formData.payer.address ? {
          zipCode: formData.payer.address.zip_code ?? null,
          federalUnit: formData.payer.address.federal_unit ?? null,
          city: formData.payer.address.city ?? null,
          neighborhood: formData.payer.address.neighborhood ?? null,
          streetName: formData.payer.address.street_name ?? null,
          streetNumber: formData.payer.address.street_number ?? null,
        } : null,
        identification: {
          type: formData.payer.identification.type,
          number: formData.payer.identification.number,
        },
      },
    };
  };

  const handleSubmit: NonNullable<PaymentComponentProps['onSubmit']> = async (paymentData) => {
    setErro(null);
    setSubmitting(true);

    try {
      const pagamento = await createCheckoutBrickPagamentoRequest(buildPayload(paymentData));
      navigate('/cupom-fiscal', {
        state: {
          pagamento,
          checkout: checkoutData,
          estadia: stayData,
        },
      });
    } catch {
      setErro('Falha ao processar pagamento com Mercado Pago. Verifique dados e tente novamente.');
      throw new Error('payment-submit-failed');
    } finally {
      setSubmitting(false);
    }
  };

  if (!mercadoPagoPublicKey) {
    return (
      <div className="min-h-screen bg-stone-100 flex items-center justify-center p-6">
        <Card
          className="w-full max-w-xl p-8 border border-red-200 shadow-xl"
          bgColor="bg-[#FDFCF8]"
          rounded="rounded-3xl"
        >
          <h1 className="text-2xl font-bold text-stone-800 mb-4">Checkout indisponível</h1>
          <p className="text-stone-600">
            Configure `VITE_MP_PUBLIC_KEY` para carregar Checkout Bricks do Mercado Pago.
          </p>
        </Card>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-stone-100 p-6 py-10">
      <div className="mx-auto grid w-full max-w-6xl gap-6 lg:grid-cols-[380px_minmax(0,1fr)]">
        <Card
          className="h-fit p-8 border border-stone-200/50 shadow-2xl"
          bgColor="bg-[#FDFCF8]"
          rounded="rounded-3xl"
        >
          <h1 className="text-3xl font-bold tracking-widest text-[#1A1A1A] mb-8">
            CHECKOUT
          </h1>

          <div className="flex flex-col gap-4 rounded-2xl border border-stone-100 bg-white p-6 shadow-sm">
            <div className="flex justify-between items-center py-1">
              <span className="text-stone-500 text-sm font-medium uppercase tracking-wider">Espaço</span>
              <span className="font-semibold text-stone-800">{stayData.roomName}</span>
            </div>

            <div className="flex justify-between items-center py-1">
              <span className="text-stone-500 text-sm font-medium uppercase tracking-wider">Horário</span>
              <span className="font-semibold text-stone-800">{stayData.reservationTime}</span>
            </div>

            <div className="flex justify-between items-center py-1">
              <span className="text-stone-500 text-sm font-medium uppercase tracking-wider">Duração</span>
              <span className="font-semibold text-stone-800">{checkoutData.duration}</span>
            </div>

            <div className="flex justify-between items-center py-1">
              <span className="text-stone-500 text-sm font-medium uppercase tracking-wider">Valor da estadia</span>
              <span className="font-semibold text-stone-800">{formatCurrency(checkoutData.stayValue)}</span>
            </div>

            <div className="flex justify-between items-center py-1">
              <span className="text-stone-500 text-sm font-medium uppercase tracking-wider">Taxa extra</span>
              <span className="font-semibold text-stone-800">{formatCurrency(checkoutData.extraFee)}</span>
            </div>

            <div className="h-px w-full bg-stone-100 my-2" />

            <span className="text-stone-400 text-xs font-bold uppercase tracking-widest">Serviços contratados</span>

            <div className="flex flex-col gap-2 pl-4 border-l-2 border-stone-200">
              {checkoutData.services.map((service: CheckoutService, idx: number) => (
                <div key={idx} className="flex justify-between items-center">
                  <span className="text-stone-600 font-medium">{service.name}</span>
                  <span className="font-semibold text-stone-800">{formatCurrency(service.price)}</span>
                </div>
              ))}
            </div>
          </div>

          <div className="mt-6 rounded-2xl border border-[#E8D6CC] bg-[#FAF0EA] p-6">
            <span className="font-bold text-stone-600 uppercase tracking-widest text-sm">Total a pagar</span>
            <div className="mt-2 text-3xl font-black text-[#B96A39]">{formatCurrency(checkoutData.total)}</div>
          </div>

          <p className="mt-6 text-sm text-stone-500">
            Checkout oficial Mercado Pago. Cartão e Pix no mesmo fluxo.
          </p>
        </Card>

        <Card
          className="p-6 sm:p-8 border border-stone-200/50 shadow-2xl"
          bgColor="bg-[#FDFCF8]"
          rounded="rounded-3xl"
        >
          <div className="mb-6 flex items-center justify-between gap-4">
            <div>
              <h2 className="text-2xl font-bold text-stone-800">Pagamento</h2>
              <p className="text-sm text-stone-500">Finalize com Checkout Bricks do Mercado Pago.</p>
            </div>
            <div className={`rounded-full px-3 py-1 text-xs font-bold uppercase tracking-wider ${brickReady ? 'bg-emerald-100 text-emerald-700' : 'bg-amber-100 text-amber-700'}`}>
              {brickReady ? 'Pronto' : 'Carregando'}
            </div>
          </div>

          {erro && (
            <div className="mb-4 rounded-2xl border border-red-200 bg-red-50 px-4 py-3 text-sm text-red-700">
              {erro}
            </div>
          )}

          {submitting && (
            <div className="mb-4 rounded-2xl border border-stone-200 bg-stone-50 px-4 py-3 text-sm text-stone-600">
              Enviando pagamento para o Mercado Pago...
            </div>
          )}

          <Payment
            initialization={initialization}
            customization={BRICK_CUSTOMIZATION}
            onReady={() => setBrickReady(true)}
            onError={(error) => {
              console.error(error);
              setErro('Erro ao carregar checkout do Mercado Pago.');
            }}
            onSubmit={handleSubmit}
            locale="pt-BR"
          />
        </Card>
      </div>
    </div>
  );
};

export default CheckoutView;
