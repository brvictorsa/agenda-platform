# Arquitetura inicial

## Direção das dependências

`presentation -> application -> domain`

`infrastructure` implementa contratos definidos pelas camadas internas e é conectada em `main/bootstrap`.

O domínio não importa Fastify, Prisma, PostgreSQL ou bibliotecas de transporte.

## Contextos

- organization: organizações, unidades e políticas.
- catalog: serviços e ofertas por unidade.
- people: profissionais, habilitações, jornadas e bloqueios.
- customer: clientes e preferências.
- availability: cálculo de disponibilidade e reserva de recursos.
- scheduling: ciclo de vida dos agendamentos.
- finance: recebimentos, reembolsos e estornos.
- audit: trilha de auditoria.

## Transação de agendamento

A implementação futura deverá executar, em uma única transação PostgreSQL:
1. Revalidar a elegibilidade e a disponibilidade.
2. Criar as reservas de recursos.
3. Criar o Appointment.
4. Inserir os eventos na Outbox.
5. Confirmar a transação.

A consulta de disponibilidade isolada não garante reserva. A integridade contra concorrência deverá ser assegurada no banco, inclusive entre unidades do mesmo profissional.

## Multi-tenancy

Todo dado de negócio deverá carregar `organizationId` direta ou indiretamente. As operações devem derivar a organização do contexto autenticado e nunca confiar em um `organizationId` enviado livremente pelo cliente HTTP. O isolamento efetivo será implementado com autorização e, após avaliação, constraints e/ou Row Level Security no PostgreSQL.
