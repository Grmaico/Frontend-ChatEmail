# Desafio para Desenvolvedor Júnior

Este projeto implementa uma aplicação para troca de mensagens utilizando **Rails** no backend e **Vue.js** no frontend. O sistema permite que usuários troquem mensagens entre si, com autenticação JWT e interface simples.

## Tecnologias Utilizadas

### Backend (Rails API)
- **Rails 8** (API-only)
- **PostgreSQL** (banco de dados relacional)
- **JWT** (autenticação)
- **Solid Queue** (processamento assíncrono de mensagens)
- **ActionMailer** (envio de emails assíncronos)
- **Rack-CORS** (suporte a CORS para frontend)

### Frontend (Vue.js)
- **Vue.js 3** (com Composition API)
- **Vite** (build tool)
- **Axios** (requisições HTTP)

## Passo a Passo para Configurar e Executar o Projeto

### Pré-requisitos
- Ruby 3.2+ (para Rails)
- Node.js 18+ (para Vue.js)
- PostgreSQL instalado e rodando

### Backend (Rails)
1. Navegue para a pasta do backend: `cd backend_chatEmail`
2. Instale as dependências: `bundle install`
3. Configure o banco: `rails db:create`, `rails db:migrate`, `rails db:seed`
4. Execute o servidor: `rails s` (porta 3000)

### Frontend (Vue.js)
1. Navegue para a pasta do frontend: `cd FrontEnd_ChatEmail`
2. Instale as dependências: `npm install`
3. Execute o servidor de desenvolvimento: `npm run dev` (porta 5173+)

### Como Usar
- Certifique-se de que ambos os servidores estão rodando.
- Acesse o frontend em http://localhost:5173 (ou porta indicada).
- Faça login com `user1@example.com` (senha: `password123`) ou crie usuários via registro.
- Envie mensagens digitando o email do destinatário.

## Funcionalidades Implementadas

### Requisitos Mínimos
- **Sistema de usuários**: Cadastro via seeds (users.rb), autenticação JWT.
- **Envio de mensagens**: `POST /messages` (autenticado).
- **Recuperação de mensagens**: `GET /messages/{user_id}` (autenticado).
- **Restrições de acesso**: Apenas usuários logados podem acessar mensagens.
- **Banco relacional**: PostgreSQL.
- **Interface de autenticação**: Input para `user_id` e senha.
- **Exibição de mensagens**: Lista organizada de enviadas/recebidas.
- **Campo para envio**: Form para compor e enviar mensagens.

### Diferenciais Implementados
- **Mecanismo de autenticação (JWT)**: Implementado no backend.
- **Processamento assíncrono**: Solid Queue para envio de emails após mensagens.
- **Atualização automática**: Polling a cada 5 segundos no frontend para novas mensagens (simulando realtime).

## Estrutura do Projeto
- `backend_chatEmail/`: Código Rails API.
- `FrontEnd_ChatEmail/`: Código Vue.js.

## Critérios de Avaliação
- **Organização e clareza**: Código modular, separado por responsabilidades.
- **Implementação correta**: Todos os requisitos básicos atendidos.
- **Boas práticas**: Uso de JWT, validações, CORS.
- **Documentação**: Este README cobre configuração, tecnologias e diferenciais.

Para mais detalhes, consulte os códigos fonte.

## Notas

- Assumindo que o backend está rodando em http://localhost:3000.
- Usuários hardcoded para demo (1, 2, 3).
- Para produção, ajuste a URL da API e implemente autenticação adequada se necessário.
