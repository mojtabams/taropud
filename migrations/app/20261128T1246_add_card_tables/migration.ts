#!/usr/bin/env -S node
import type { Contract as Start } from '../../snapshots/920a87b50729a867e21706dd0fa5c3739e273a84ed89eb2f3525633b2d6ef85c/contract';
import startContract from '../../snapshots/920a87b50729a867e21706dd0fa5c3739e273a84ed89eb2f3525633b2d6ef85c/contract.json' with { type: 'json' };
import type { Contract as End } from '../../snapshots/e63eef483eaa21dac7f895dcd2785f5e457ee074840566b8c859a03b36d5b667/contract';
import endContract from '../../snapshots/e63eef483eaa21dac7f895dcd2785f5e457ee074840566b8c859a03b36d5b667/contract.json' with { type: 'json' };
import {
  Migration,
  MigrationCLI,
  checkExpression,
  col,
  primaryKey,
  sql,
} from '@prisma/orm-postgres/migration';

export default class M extends Migration<Start, End> {
  override readonly startContractJson = startContract;
  override readonly endContractJson = endContract;

  override get operations() {
    return [
      this.createTable({
        schema: 'public',
        table: 'card',
        columns: [
          col('arcana', 'text', { notNull: true, codecRef: { codecId: 'pg/text@1' } }),
          col('id', 'SERIAL', { notNull: true, codecRef: { codecId: 'pg/int4@1' } }),
          col('number', 'int4', { notNull: true, codecRef: { codecId: 'pg/int4@1' } }),
          col('slug', 'text', { notNull: true, codecRef: { codecId: 'pg/text@1' } }),
          col('sortOrder', 'int4', { notNull: true, codecRef: { codecId: 'pg/int4@1' } }),
          col('suit', 'text', { codecRef: { codecId: 'pg/text@1' } }),
        ],
        constraints: [
          primaryKey(['id']),
          checkExpression('card_arcana_check_6c409c3a', sql`"arcana" IN ('major', 'minor')`),
          checkExpression(
            'card_suit_check_2848981f',
            sql`"suit" IN ('wands', 'cups', 'swords', 'pentacles')`,
          ),
        ],
      }),
      this.createTable({
        schema: 'public',
        table: 'card_translation',
        columns: [
          col('cardId', 'int4', { notNull: true, codecRef: { codecId: 'pg/int4@1' } }),
          col('careerMeaning', 'text', { codecRef: { codecId: 'pg/text@1' } }),
          col('id', 'SERIAL', { notNull: true, codecRef: { codecId: 'pg/int4@1' } }),
          col('locale', 'character varying(16)', {
            notNull: true,
            codecRef: { codecId: 'sql/varchar@1', typeParams: { length: 16 } },
          }),
          col('loveMeaning', 'text', { codecRef: { codecId: 'pg/text@1' } }),
          col('name', 'text', { notNull: true, codecRef: { codecId: 'pg/text@1' } }),
          col('reversedMeaning', 'text', { notNull: true, codecRef: { codecId: 'pg/text@1' } }),
          col('uprightMeaning', 'text', { notNull: true, codecRef: { codecId: 'pg/text@1' } }),
        ],
        constraints: [primaryKey(['id'])],
      }),
      this.addUnique({
        schema: 'public',
        table: 'card',
        constraint: 'card_slug_key',
        columns: ['slug'],
      }),
      this.addUnique({
        schema: 'public',
        table: 'card',
        constraint: 'card_sortOrder_key',
        columns: ['sortOrder'],
      }),
      this.addUnique({
        schema: 'public',
        table: 'card_translation',
        constraint: 'card_translation_cardId_locale_key',
        columns: ['cardId', 'locale'],
      }),
      this.createIndex({
        schema: 'public',
        table: 'card_translation',
        index: 'card_translation_cardId_idx_c511c1e1',
        columns: ['cardId'],
      }),
      this.addForeignKey({
        schema: 'public',
        table: 'card_translation',
        foreignKey: {
          name: 'card_translation_cardId_fkey',
          columns: ['cardId'],
          references: { schema: 'public', table: 'card', columns: ['id'] },
          onDelete: 'cascade',
        },
      }),
    ];
  }
}

MigrationCLI.run(import.meta.url, M);
