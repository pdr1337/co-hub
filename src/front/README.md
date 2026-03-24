# Projeto Front-end - Documentação

Abaixo está a explicação detalhada de cada diretório do projeto, o que deve ser colocado em cada um e exemplos práticos para sua organização.

---

## 📂 Estrutura de Pastas e Exemplos

### 1. `common/`
Contém arquivos que são compartilhados globalmente em toda a aplicação, como tipos globais, constantes e configurações que não mudam.
*   **Exemplo:** `common/constants.ts` (ex: `API_URL = "http://localhost:8080"`), `common/types.ts` (ex: interfaces globais de resposta de API).

### 2. `components/`
Contém componentes de UI genéricos e "burros" (que não possuem lógica de negócio). Devem ser altamente reutilizáveis.
*   **Exemplo:** `components/Button/index.tsx`, `components/Modal/index.tsx`, `components/Input/index.tsx`.

### 3. `contexts/`
Utilizado para o React Context API. Lógica de estado que precisa estar em toda a árvore mas é simples demais para o Redux.
*   **Exemplo:** `contexts/ThemeContext.tsx` (Dark/Light mode), `contexts/NotificationContext.tsx` (Toast centralizado).

### 4. `features/`
A parte mais importante. Agrupa tudo o que for de uma funcionalidade específica. Se a aplicação tiver um módulo de "Usuários" e outro de "Pagamentos", cada um terá sua subpasta aqui.
*   **Exemplo:** `features/auth/LoginCard.tsx`, `features/wallet/TransferForm.tsx`, `features/transactions/TransactionList.tsx`.

### 5. `layout/`
Componentes que definem o esqueleto visual da página. Layouts que envolvem o conteúdo principal.
*   **Exemplo:** `layout/MainLayout.tsx` (contendo Sidebar e Header), `layout/AuthLayout.tsx` (layout simplificado para telas de Login).

### 6. `pages/`
As telas completas da aplicação. Elas costumam orquestrar os componentes das `features` e `layout`. Cada rota aponta para uma página aqui.
*   **Exemplo:** `pages/Dashboard.tsx`, `pages/Profile.tsx`, `pages/NotFound.tsx`.

### 7. `routes/`
Concentra toda a configuração de navegação e proteção de rotas (rotas privadas vs públicas).
*   **Exemplo:** `routes/index.tsx` (Lista de rotas usando `react-router-dom`).

### 8. `services/`
Configuração de comunicação externa. Onde o Axios é instanciado e onde as chamadas genéricas de API residem.
*   **Exemplo:** `services/api.ts` (Instância do Axios com interceptadores de Token).

### 9. `store/`
Configuração central do Redux Toolkit.
*   **Exemplo:** `store/index.ts` (O arquivo que configura o Store com os Reducers das `features`).

### 10. `utils/`
Pequenas funções utilitárias que realizam tarefas puramente lógicas.
*   **Exemplo:** `utils/formatCurrency.ts` (converte `1000` em `R$ 1.000,00`), `utils/dateHelpers.ts` (formata datas usando `date-fns`).

---

## 📚 Bibliotecas Principais

- **Vite**: Ferramenta de build e servidor de desenvolvimento ultra rápido.
- **Redux Toolkit**: Padrão moderno para gerenciamento de estado global.
- **React Router Dom**: Navegação entre telas com URLs e Histórico.
- **Axios**: Cliente para consumo de APIs REST.
- **TanStack React Query**: Gerenciamento de cache e sincronização de dados assíncronos.
- **MUI (@mui/material)**: Sistema de design (botões, tabelas, cards prontos).
- **Tailwind CSS**: Estilização via classes utilitárias diretamente no HTML.
- **Lucide React**: Biblioteca de ícones leves e elegantes.

---

## 🚀 Exemplo de Fluxo

Imagina que o usuário acessa `/dashboard`:
1. O **`routes/`** identifica a URL e chama a **`pages/Dashboard.tsx`**.
2. A página **`Dashboard`** usa o **`layout/MainLayout.tsx`** para ter um cabeçalho.
3. Dentro do conteúdo, ela renderiza a **`features/transactions/TransactionList.tsx`**.
4. Este componente usa o **`store/`** para pegar os dados e o **`utils/formatCurrency.ts`** para exibir os valores formatados.
