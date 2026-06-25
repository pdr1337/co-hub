# Código do projeto

[Código do front-end](../src/front) -- repositório do código do front-end

[Código do back-end](../src/back)  -- repositório do código do back-end

## Checkout Mercado Pago Bricks

### Front

Crie `front/.env` baseado em [front/.env.example](/Users/guilhermefaglioni/Documents/Development/Eng%20Software/S2/TI2/plf-es-2026-1-ti2-1372100-co-hub/src/front/.env.example):

```env
VITE_API_BASE_URL=http://localhost:8080
VITE_MP_PUBLIC_KEY=TEST-xxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxx
```

- `VITE_API_BASE_URL`: URL do backend Spring Boot.
- `VITE_MP_PUBLIC_KEY`: Public Key da conta Mercado Pago.

### Back

No perfil local, use `back/cohubapi/src/main/resources/application-local.properties` ou variáveis de ambiente:

```properties
SPRING_PROFILES_ACTIVE=local
MP_ACCESS_TOKEN=TEST-xxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxx
MP_BASE_URL=https://api.mercadopago.com
DB_HOST=localhost
DB_PORT=3306
DB_NAME=cohub
DB_USER=cohub_user
DB_PASSWORD=cohub_pass
```

- `MP_ACCESS_TOKEN`: Access Token da conta Mercado Pago. Obrigatório no backend.
- `MP_BASE_URL`: manter `https://api.mercadopago.com` em uso normal.

### Fluxo esperado

1. Front inicializa SDK com `VITE_MP_PUBLIC_KEY`.
2. Usuário abre `/checkout`.
3. `Payment Brick` coleta cartão ou Pix.
4. Front envia dados para `POST /api/pagamentos/checkout-bricks`.
5. Backend chama API `/v1/payments` do Mercado Pago com `MP_ACCESS_TOKEN`.
6. Front abre `/cupom-fiscal`:
   - `APPROVED`: mostra comprovante aprovado.
   - `PENDING` + `PIX`: mostra QR Code + copia-e-cola.

### Sandbox

- Use credenciais `TEST-...` do painel Mercado Pago Developers.
- Public Key `TEST-...` vai no front.
- Access Token `TEST-...` vai no backend.
- Para cartão e Pix reais de teste, use os dados oficiais da documentação Mercado Pago Developers.
