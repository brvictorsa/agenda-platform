# Agenda Platform — foundation

Starter de um monólito modular para plataforma SaaS de agendamentos.

## Decisões consolidadas

- Node.js 24.11+ e TypeScript
- REST com Fastify
- PostgreSQL 18
- Prisma ORM 8 (contrato PSL)
- Vitest
- UUID para identificadores
- Valores monetários planejados como `Decimal(12,2)` no modelo financeiro
- Reserva de disponibilidade e gravação na Outbox na mesma transação PostgreSQL

## Pré-requisitos

- Node.js 24.11 ou superior
- npm
- Docker com Docker Compose

## Instalação

```bash
cp .env.example .env
npm install
npm run db:up
```

## Prisma ORM 8

O contrato está em `src/prisma/contract.prisma`. Após instalar as dependências:

```bash
npm run prisma:emit
```

O comando gera `contract.json` e `contract.d.ts` ao lado do contrato. Esses artefatos são gerados localmente e não são versionados.

Para criar e aplicar a primeira migração, siga o fluxo do Prisma ORM 8:

```bash
npx prisma migration plan --name foundation
npx prisma db migrate
```

Revise o plano antes de aplicar em qualquer banco que contenha dados importantes.

## Executar

```bash
npm run dev
```

Verificação:

```bash
curl http://127.0.0.1:3000/health
```

## Testes

```bash
npm test
npm run typecheck
npm run build
```

## Organização

- `modules/`: contextos de negócio; cada módulo terá domínio, aplicação, infraestrutura e apresentação.
- `shared/domain`: primitivas pequenas e independentes de tecnologia.
- `infrastructure/`: configuração e integrações técnicas.
- `main/`: composição da aplicação e adaptadores HTTP.
- `src/prisma`: contrato de dados e cliente Prisma ORM 8.

## Estado deste starter

A fundação inclui configuração, endpoint de saúde, teste HTTP, primitivas de domínio e contrato inicial de Organization/Unit/Outbox.

Ainda não inclui os casos de uso de negócio, autenticação/autorização, isolamento multi-tenant efetivo, worker da Outbox ou a reserva concorrente de horários. Essas partes serão implementadas em incrementos seguintes, com testes e constraints de banco.

## Segurança

O `.env` é ignorado pelo Git. As credenciais do Compose são apenas para desenvolvimento local; substitua-as antes de qualquer ambiente compartilhado.
