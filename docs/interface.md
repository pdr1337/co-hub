## 6. Interface do sistema

Esta seção apresenta as principais interfaces do Co-Hub já implementadas, demonstrando
a interação do usuário com a plataforma ao longo dos quatro processos de negócio
(gerenciamento de usuários, gerenciamento de salas, agendamento e checkout), além do
painel de indicadores de desempenho. As imagens a seguir são capturas reais do sistema
em funcionamento.

---

## 6.1. Tela principal do sistema

A tela principal (Home) é o ponto de entrada após o login. Ela se adapta ao perfil do
usuário: o **Cliente** visualiza atalhos para buscar salas, acompanhar reservas e revisar
seu perfil; o **Dono** visualiza atalhos para gerir suas salas, cadastrar novos espaços e
acompanhar a agenda. No topo são exibidos os dados da sessão (nome, e-mail e documento).

![Tela principal - Cliente](images/tela-home-cliente.png "Tela principal do sistema - visão Cliente.")

![Tela principal - Dono](images/tela-home-dono.png "Tela principal do sistema - visão Dono.")

---

## 6.2. Telas do Processo 1 — Gerenciamento de Usuários

**Login:** tela de autenticação onde o usuário informa e-mail e senha para acessar a
plataforma.

![Tela de Login](images/tela-login.png "Tela de login do usuário.")

**Cadastro de usuário:** formulário de registro em etapas, no qual o usuário informa seus
dados pessoais e seleciona o tipo de perfil (Cliente ou Dono).

![Tela de Cadastro](images/tela-cadastro.png "Tela de cadastro de usuário.")

![Tela de Cadastro](images/tela-cadastro1.png "Tela de cadastro de usuário.")

**Perfil do usuário:** exibe os dados cadastrados, permitindo ao usuário consultar suas
informações.

![Tela de Perfil](images/tela-perfil.png "Tela de consulta do perfil do usuário.")

**Edição de perfil:** permite ao usuário atualizar seus dados cadastrais.

![Tela de Edição de Perfil](images/tela-editar-perfil.png "Tela de edição de perfil.")

**Exclusão de perfil:** tela de confirmação para remoção da conta do usuário.

![Tela de Exclusão de Perfil](images/tela-excluir-perfil.png "Tela de exclusão de perfil.")

---

## 6.3. Telas do Processo 2 — Gerenciamento de Salas

**Cadastro de sala:** formulário em que o Dono cadastra um novo espaço, definindo nome,
tipo, capacidade, preço, recursos adicionais e imagem.

![Tela de Cadastro de Sala](images/tela-cadastrar-sala.png "Tela de cadastro de sala.")

**Consulta de salas e recursos:** lista as salas publicadas pelo Dono, com seus recursos,
permitindo gerenciá-las.

![Tela de Consulta de Salas](images/tela-consultar-salas.png "Tela de consulta de salas e recursos.")

**Edição de sala:** permite ao Dono alterar os dados de uma sala existente.

![Tela de Edição de Sala](images/tela-editar-sala.png "Tela de edição de sala.")

**Exclusão de sala:** tela de confirmação para remover uma sala.

![Tela de Exclusão de Sala](images/tela-excluir-sala.png "Tela de confirmação de exclusão de sala.")

---

## 6.4. Telas do Processo 3 — Agendamento de Salas

**Seleção de sala:** o Cliente visualiza as salas disponíveis e escolhe a desejada.

![Tela de Seleção de Sala](images/tela-selecionar-sala.png "Tela de seleção de sala.")

**Consulta de disponibilidade:** o Cliente informa data e horário e o sistema verifica a
disponibilidade da sala, evitando sobreposição de reservas.

![Tela de Disponibilidade](images/tela-consultar-disponibilidade.png "Tela de consulta de disponibilidade.")

**Seleção de recursos adicionais:** o Cliente pode contratar recursos extras (projetor,
café, internet, etc.) para a reserva.

![Tela de Seleção de Recursos](images/tela-selecionar-adicionais.png "Tela de seleção de recursos adicionais.")

**Confirmação da reserva:** apresenta o resumo da reserva (sala, período, recursos e valor)
para o Cliente confirmar o agendamento.

![Tela de Confirmação de Reserva](images/tela-confirmar-reserva.png "Tela de confirmação de reserva.")

---

## 6.5. Telas do Processo 4 — Checkout

**Encerramento da estadia:** o Cliente solicita o encerramento da estadia na plataforma.

![Tela de Encerramento da Estadia](images/tela-encerrar-estadia.png "Tela de encerramento da estadia.")

**Registro de pendência:** o Dono registra eventuais pendências ou danos, com valor
adicional, após vistoriar a sala.

![Tela de Registro de Pendência](images/tela-registrar-pendencia.png "Tela de registro de pendência.")

**Finalização do pagamento:** apresenta o extrato detalhado da estadia (duração, valor,
recursos, taxas e total) e as opções de pagamento.

![Tela de Finalização de Pagamento](images/tela-finalizar-pagamento.png "Tela de finalização de pagamento.")

**Pagamento com cartão:** formulário para pagamento com cartão de crédito.

![Tela de Pagamento com Cartão](images/tela-pagar-cartao.png "Tela de pagamento com cartão.")

**Pagamento com Pix:** exibe o QR Code e o código para pagamento via Pix.

![Tela de Pagamento com Pix](images/tela-pagar-pix.png "Tela de pagamento com Pix.")

**Cupom fiscal:** comprovante emitido ao final do pagamento, consolidando os valores da
estadia.

![Tela de Cupom Fiscal](images/tela-cupom-fiscal.png "Tela de cupom fiscal.")

---

## 6.6. Indicadores de desempenho

Painel do Gestor (Dono) que apresenta os indicadores de desempenho em tempo real: taxa de
ocupação das salas, taxa de cancelamento de reservas e faturamento médio por tipo de sala.

![Tela de Indicadores de Desempenho](images/tela-indicadores.png "Painel de indicadores de desempenho.")
