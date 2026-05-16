# Vetta — Website & Painel de Operações

Projeto demonstrativo — site institucional e painel de operações confidenciais.

Resumo
- Site institucional com identidade visual "Vetta" (tema luxo: preto, dourado, madeira e raízes de uva).
- Página principal com objeto 3D interativo (Spline) e seção de operações separada.
- Painel de operações com fluxo de login, criação de conta, depósito, saque e exclusão.

Status
- Frontend: React + Vite
- Backend: Express (API simples com DB em JSON para demonstração)

Estrutura do repositório

- `index.html`, `src/` — frontend React + CSS
- `operacoes.html`, `src/operacoes.jsx` — página de operações (login + dashboard)
- `server/flow-timer/banco-app/backend/` — backend Express (API de contas)

Como rodar localmente

1. Frontend

```bash
# Na raiz do projeto
npm install
npm run dev
```

O Vite por padrão abre em `http://localhost:5173` (ou outra porta disponível). Abra `index.html` ou acesse a URL mostrada.

2. Backend (API de contas)

```bash
cd server/flow-timer/banco-app/backend
npm install
npm run dev
```

O backend executa por padrão em `http://localhost:3001` e expõe endpoints em `/api/accounts`.

Notas de uso
- A página de operações (`operacoes.html`) comunica com o backend em `http://localhost:3001/api/accounts`.
- Na tela de login, se o `ID` não existir o usuário pode criar um login (nome + e-mail). Não é permitido criar múltiplas contas com o mesmo e-mail.

Créditos

- Bruno — Desenvolvimento frontend e design
- Danilashionshion — Backend / colaborador

Contato
- Bruno — ((11)941007670 ou perfil GitHub)
- Danilashionshion — ((11 98311-5205))
