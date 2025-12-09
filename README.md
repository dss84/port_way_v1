# Way Seguros

Projeto composto por **frontend (Vite + Vue 3)** e um **backend Node/Express** dedicado ao formulário “Trabalhe Conosco”.

## Pré-requisitos

- Node.js 18+

## Variáveis de ambiente

Copie os arquivos de exemplo e preencha com suas credenciais antes de buildar ou fazer deploy:

```bash
cp .env.example .env
cp backend/.env.example backend/.env
```

| Arquivo | Variáveis | Descrição |
| --- | --- | --- |
| `.env` | `VITE_EMAILJS_PUBLIC_KEY`, `VITE_EMAILJS_SERVICE_ID`, `VITE_EMAILJS_TEMPLATE_ID` | Credenciais do EmailJS usadas no formulário de contato. |
| `.env` | `VITE_JOBS_ENDPOINT` | URL completa ou relativa para o endpoint `/api/trabalhe-conosco`. |
| `backend/.env` | `PORT`, `ALLOWED_ORIGINS` | Configurações do servidor Express. |
| `backend/.env` | `RECEIVER_EMAIL`, `SMTP_*` | Dados do SMTP usado pelo Nodemailer. |

> Nunca versione arquivos `.env` com chaves reais. Eles já estão ignorados pelo Git.

## Instalação

```bash
npm install
cd backend && npm install
```

## Desenvolvimento

Em terminais separados:

```bash
# Frontend
npm run dev

# Backend
cd backend && npm start
```

O backend escuta `PORT` (padrão 3000) e valida as origens permitidas via `ALLOWED_ORIGINS`.

## Build

```bash
npm run build
```

O diretório `dist/` pode ser publicado em qualquer host estático (Vercel, Netlify etc.). Certifique-se de expor `VITE_*` como variáveis de ambiente no momento do build/deploy.
