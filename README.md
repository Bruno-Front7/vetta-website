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

Como colaborar / publicar no GitHub

Opções rápidas:
- Convidar `Danilashionshion` como collaborator nas Settings do seu repositório (recomendado).
- Ou, se ele criar um repositório vazio no GitHub, adicione a remote dele e faça push:

```bash
# exemplo (substitua pela URL real do repo do Danilashionshion)
git remote add dani https://github.com/Danilashionshion/vetta-website.git
git push dani main
```

Para marcar co-autoria em um commit existente (opcional):

```bash
git commit --amend -m "Mensagem do commit\n\nCo-authored-by: Danilashionshion <email@exemplo.com>"
git push --force
```

Contato
- Bruno — ((11)941007670 ou perfil GitHub)
- Danilashionshion — (adicione perfil GitHub)
