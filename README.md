# Outsera Challenge

Monorepo com pnpm: o back-end fica em `apps/backend` e o front-end em `apps/frontend`.

## Como rodar

Precisa de Node 26 (tem um `.nvmrc` na raiz) e pnpm 11. Na raiz:

```bash
pnpm install
pnpm dev
```

O `pnpm dev` sobe os dois juntos: o back-end em http://localhost:3333 e o front-end em http://localhost:3000. Pra subir só um deles:

```bash
pnpm dev:backend
pnpm dev:frontend
```

O front-end consome só a API pública (`https://challenge.outsera.tech/api`) e não depende do back-end daqui, então dá pra subir ele sozinho. O back-end não precisa de `.env` pra rodar, os valores padrão já funcionam. Se quiser mudar a porta ou o CSV, copia o `apps/backend/.env.example` pra `.env` e ajusta.

## Testes

Pra rodar os testes dos dois apps de uma vez:

```bash
pnpm test
```

### Back-end

```bash
pnpm --filter backend test         # Vitest, unitários e integração
pnpm --filter backend test:watch
```

### Front-end

```bash
pnpm --filter frontend test        # Vitest + React Testing Library, com a API mockada pelo MSW
pnpm --filter frontend test:watch
```
