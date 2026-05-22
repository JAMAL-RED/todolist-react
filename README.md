# TodoList React

Aplicação de lista de tarefas desenvolvida como front-end de uma API REST construída em .NET 10. O projeto consome a API utilizando React 19 e Vite 8, aplicando conceitos modernos de desenvolvimento front-end como hooks, Context API e componentização.

---

## Visão Geral

Este repositório representa a camada front-end de um projeto full stack. A API back-end foi desenvolvida em .NET 10 com autenticação e autorização via token JWT, validações e boas práticas de arquitetura REST. O front-end consome essa API utilizando React, gerenciando autenticação, estado global e requisições HTTP de forma estruturada.

---

## Funcionalidades

- Autenticação de usuários com token JWT
- Listagem de tarefas do usuário autenticado
- Adição de novas tarefas
- Marcação de tarefas como concluídas
- Remoção de tarefas
- Gerenciamento de estado global via Context API
- Proteção de rotas para usuários não autenticados

---

## Tecnologias Utilizadas

| Tecnologia | Versão | Descrição |
|------------|--------|-----------|
| [React](https://react.dev/) | 19.x | Biblioteca JavaScript para interfaces de usuário |
| [Vite](https://vitejs.dev/) | 8.x | Build tool e servidor de desenvolvimento |
| JavaScript (ES6+) | — | Linguagem principal do projeto |
| CSS | — | Estilização customizada sem frameworks externos |
| ESLint | 10.x | Linting e qualidade de código |

---

## Conceitos Aplicados

**Hooks**
- `useState` para controle de estado local dos componentes
- `useEffect` para chamadas à API e efeitos colaterais
- `useContext` para consumo do contexto global da aplicação

**Context API**
- Contexto de autenticação para gerenciar o token JWT e dados do usuário
- Compartilhamento de estado entre componentes sem prop drilling

**Componentização**
- Separação de responsabilidades em componentes reutilizáveis
- Controlled components para formulários
- Organização clara entre componentes de apresentação e lógica

**Consumo de API REST**
- Requisições HTTP com `fetch`
- Envio do token JWT no header `Authorization`
- Tratamento de erros e respostas da API

---

## Back-end relacionado

A API consumida por este projeto foi desenvolvida em **.NET 10** e contempla:

- Autenticação e autorização com **JWT (Bearer Token)**
- Endpoints RESTful para gerenciamento de tarefas
- Validações de entrada com boas práticas
- Arquitetura limpa e separação de responsabilidades

---

## Estrutura do Projeto

```
todolist-react/
├── public/                  # Arquivos estáticos públicos
├── src/
│   ├── components/          # Componentes reutilizáveis
│   ├── context/             # Context API (autenticação e estado global)
│   ├── hooks/               # Custom hooks
│   ├── services/            # Camada de comunicação com a API
│   ├── App.jsx              # Componente raiz da aplicação
│   ├── App.css              # Estilos do componente App
│   ├── main.jsx             # Ponto de entrada
│   └── index.css            # Estilos globais
├── index.html               # HTML raiz
├── vite.config.js           # Configuração do Vite
├── eslint.config.js         # Configuração do ESLint
└── package.json             # Dependências e scripts
```

---

## Como Rodar Localmente

### Pré-requisitos

- [Node.js](https://nodejs.org/) v18 ou superior
- API back-end em execução (necessária para o funcionamento completo)

### Instalação

```bash
# Clone o repositório
git clone https://github.com/JAMAL-RED/todolist-react.git

# Acesse a pasta do projeto
cd todolist-react

# Instale as dependências
npm install

# Inicie o servidor de desenvolvimento
npm run dev
```

A aplicação estará disponível em `http://localhost:5173`

### Variáveis de Ambiente

Crie um arquivo `.env` na raiz do projeto e configure a URL base da API:

```env
VITE_API_URL=https://sua-api.com
```

### Scripts Disponíveis

```bash
npm run dev       # Inicia o servidor de desenvolvimento com HMR
npm run build     # Gera a build de produção
npm run preview   # Visualiza a build de produção localmente
npm run lint      # Executa o ESLint para verificar o código
```

---

## Dependências

```json
"dependencies": {
  "react": "^19.2.5",
  "react-dom": "^19.2.5"
},
"devDependencies": {
  "vite": "^8.0.10",
  "@vitejs/plugin-react": "^6.0.1",
  "eslint": "^10.2.1",
  "eslint-plugin-react-hooks": "^7.1.1",
  "eslint-plugin-react-refresh": "^0.5.2"
}
```

---

## Próximos Passos

- [ ] Migração para TypeScript
- [ ] Filtros por status (todas, ativas, concluídas)
- [ ] Edição inline de tarefas
- [ ] Testes unitários com Vitest
- [ ] Deploy em produção

---

## Autor

**JAMAL-RED**

[![GitHub](https://img.shields.io/badge/GitHub-JAMAL--RED-181717?style=flat&logo=github)](https://github.com/JAMAL-RED)

---

## Licença

Este projeto está sob a licença MIT. Veja o arquivo [LICENSE](./LICENSE) para mais detalhes.
