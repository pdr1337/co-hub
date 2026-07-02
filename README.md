# Co-Hub

O projeto Co-Hub tem como objetivo principal desenvolver um sistema centralizado de gerenciamento de espaços de coworking, visando automatizar o fluxo de reservas, o controle de ofertas de ambientes e a gestão de usuários. A plataforma busca substituir processos manuais e ineficientes, como o uso de agendas físicas ou planilhas, integrando a interface do cliente e o painel administrativo do gestor da sala em um único ambiente. Com isso, a ferramenta procura mitigar problemas operacionais recorrentes no setor, como a sobreposição de reservas  e a cobrança imprecisa de serviços adicionais.

Além disso, a solução foi criada para proporcionar uma experiência autônoma e fluida. O cliente poderá realizar buscas utilizando filtros de localização e preço, efetuar agendamentos com validação de disponibilidade em tempo real e concluir sua estadia por meio de um checkout e pagamento totalmente digital, que detalha o tempo de uso e os recursos extras consumidos. Para os donos dos espaços, a aplicação oferece um controle financeiro rigoroso e inteligência operacional para acompanhar a lotação de seus ambientes, assegurando que cada serviço prestado seja devidamente faturado e impulsionando a escalabilidade do negócio.

## Integrantes

* Antônio Augusto Vilela Campos
* Guilherme Costa Barbosa Faglioni
* Pedro Axer Freitas Borges
* Rafaela da Silveira Lima


## Professor

* Eveline Alonso Veloso
* Juliana Amaral Baroni de Carvalho


## Instruções de utilização

### Pré-requisitos
- **Java 17+**
- **Node.js** (v18+ recomendado)
- **Docker** e **Docker Compose**

### 1. Banco de Dados (MariaDB)
O projeto utiliza um banco de dados rodando via Docker.
1. Abra o terminal e navegue até a pasta do backend: `cd src/back/cohubapi`
2. Inicie os containers em segundo plano: `docker compose up -d`

### 2. Backend (Spring Boot API)
1. Com o banco de dados rodando, ainda na pasta `src/back/cohubapi`, inicie o servidor:
   - No Windows: `.\mvnw.cmd spring-boot:run`
   - No Linux/Mac: `./mvnw spring-boot:run`
2. A API ficará disponível em `http://localhost:8080`

### 3. Frontend (React + Vite)
1. Em um novo terminal, navegue até a pasta do frontend: `cd src/front`
2. Configure as variáveis de ambiente: copie o arquivo `.env.example` e renomeie para `.env`.
   - Lembre-se de adicionar a sua `VITE_MP_PUBLIC_KEY` de testes do Mercado Pago no `.env` para que o checkout funcione.
3. Instale as dependências: `npm install`
4. Inicie a aplicação: `npm run dev`
5. Acesse o sistema pelo navegador em `http://localhost:5173/`

## Histórico de versões

* 0.1.1
    * CHANGE: Atualização das documentações. Código permaneceu inalterado.
* 0.1.0
    * Implementação da funcionalidade X pertencente ao processo P.
* 0.0.1
    * Trabalhando na modelagem do processo de negócio.

