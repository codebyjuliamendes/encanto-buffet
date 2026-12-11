# Encanto Buffet — São Luís

Site institucional, simulador de orçamento em tempo real, assistente inteligente com IA e agenda integrada para o **Encanto Buffet** (`@encantobuffetslz` · WhatsApp `(98) 92008-7781`).

## URL em produção
- **Site e API (Cloudflare Workers):** https://encanto-buffet.encantobuffetslz.workers.dev

## Arquitetura
- **Frontend:** Vite + React 19 + TypeScript (`src/`) seguindo o Kit de Design Encanto (`#2F3426` Oliva, `#F3EEE4` Marfim, `#C2AA7C` Champanhe, `#7D6539` Bronze, `#1E2119` Tinta, Cormorant Garamond + Instrument Sans).
- **Backend Edge:** Cloudflare Worker (`worker/index.ts`) com Workers Static Assets (`dist/`).
- **Banco de Dados:** Cloudflare D1 (`encanto-buffet-db`) com tabelas `menus`, `locations`, `blocked_dates`, `reservations` e `ai_logs` (`db/schema.sql`, `db/seed.sql`).
- **Inteligência Artificial:** Cloudflare Workers AI (`@cf/meta/llama-3.3-70b-instruct-fp8-fast`) via `POST /api/ai/assistant`, calculando orçamentos conforme as regras oficiais do buffet e preenchendo o simulador em 1 clique.

## Como conectar seu domínio próprio no Cloudflare
1. No painel do Cloudflare (`https://dash.cloudflare.com`), adicione o domínio desejado (**Add a domain**) e atualize os nameservers no registrador (ex.: Registro.br).
2. Quando o domínio estiver **Active**, acesse **Compute (Workers) → Workers & Pages → `encanto-buffet` → Settings → Domains & Routes → Add → Custom Domain** e informe `encantobuffet.com.br` (ou `www.encantobuffet.com.br`). O SSL é emitido automaticamente.

## Desenvolvimento local
```bash
npm install
npm run dev
```

## Deploy via Wrangler
```bash
npm run build
npx wrangler deploy
```
