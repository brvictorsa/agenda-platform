#!/usr/bin/env -S node
import type { Contract as End } from '../../snapshots/542fb658634c4f8b4e7648a93e60dba1bf5a386f306578b45d55939d7638dcb4/contract';
import endContract from '../../snapshots/542fb658634c4f8b4e7648a93e60dba1bf5a386f306578b45d55939d7638dcb4/contract.json' with { type: 'json' };
import type { Contract as Start } from '../../snapshots/f35c87be5d828c972477b6b1800400981852f450869b6aa9ffd63b3e0597fefb/contract';
import startContract from '../../snapshots/f35c87be5d828c972477b6b1800400981852f450869b6aa9ffd63b3e0597fefb/contract.json' with { type: 'json' };
import { Migration, MigrationCLI } from '@prisma/orm-postgres/migration';

export default class M extends Migration<Start, End> {
  override readonly startContractJson = startContract;
  override readonly endContractJson = endContract;

  override get operations() {
    return [
      ...this.renameColumn({
        schema: 'public',
        table: 'organizations',
        column: 'createdAt',
        to: 'created_at',
      }),
      ...this.renameColumn({
        schema: 'public',
        table: 'organizations',
        column: 'updatedAt',
        to: 'updated_at',
      }),
      ...this.renameColumn({
        schema: 'public',
        table: 'outbox_messages',
        column: 'aggregateId',
        to: 'aggregate_id',
      }),
      ...this.renameColumn({
        schema: 'public',
        table: 'outbox_messages',
        column: 'aggregateType',
        to: 'aggregate_type',
      }),
      ...this.renameColumn({
        schema: 'public',
        table: 'outbox_messages',
        column: 'eventType',
        to: 'event_type',
      }),
      ...this.renameColumn({
        schema: 'public',
        table: 'outbox_messages',
        column: 'eventVersion',
        to: 'event_version',
      }),
      ...this.renameColumn({
        schema: 'public',
        table: 'outbox_messages',
        column: 'lastError',
        to: 'last_error',
      }),
      ...this.renameColumn({
        schema: 'public',
        table: 'outbox_messages',
        column: 'occurredAt',
        to: 'occurred_at',
      }),
      ...this.renameColumn({
        schema: 'public',
        table: 'outbox_messages',
        column: 'publishedAt',
        to: 'pusblished_at',
      }),
      ...this.renameColumn({
        schema: 'public',
        table: 'units',
        column: 'createdAt',
        to: 'created_at',
      }),
      ...this.renameColumn({
        schema: 'public',
        table: 'units',
        column: 'organizationId',
        to: 'organization_id',
      }),
      ...this.renameColumn({
        schema: 'public',
        table: 'units',
        column: 'updatedAt',
        to: 'updated_at',
      }),
      this.alterColumnType({
        schema: 'public',
        table: 'organizations',
        column: 'created_at',
        type: 'timestamptz(6)',
        operationClass: 'widening',
      }),
      this.alterColumnType({
        schema: 'public',
        table: 'organizations',
        column: 'updated_at',
        type: 'timestamptz(6)',
        operationClass: 'widening',
      }),
      this.alterColumnType({
        schema: 'public',
        table: 'outbox_messages',
        column: 'occurred_at',
        type: 'timestamptz(6)',
        operationClass: 'widening',
      }),
      this.alterColumnType({
        schema: 'public',
        table: 'outbox_messages',
        column: 'pusblished_at',
        type: 'timestamptz(6)',
        operationClass: 'widening',
      }),
      this.alterColumnType({
        schema: 'public',
        table: 'units',
        column: 'created_at',
        type: 'timestamptz(6)',
        operationClass: 'widening',
      }),
      this.alterColumnType({
        schema: 'public',
        table: 'units',
        column: 'updated_at',
        type: 'timestamptz(6)',
        operationClass: 'widening',
      }),
    ];
  }
}

MigrationCLI.run(import.meta.url, M);
