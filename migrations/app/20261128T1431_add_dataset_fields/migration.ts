#!/usr/bin/env -S node
import type { Contract as End } from '../../snapshots/959d48750cdbad16ce2fed370c182af2c935abd7e79218f8f4bde5048a774f05/contract';
import endContract from '../../snapshots/959d48750cdbad16ce2fed370c182af2c935abd7e79218f8f4bde5048a774f05/contract.json' with { type: 'json' };
import type { Contract as Start } from '../../snapshots/e63eef483eaa21dac7f895dcd2785f5e457ee074840566b8c859a03b36d5b667/contract';
import startContract from '../../snapshots/e63eef483eaa21dac7f895dcd2785f5e457ee074840566b8c859a03b36d5b667/contract.json' with { type: 'json' };
import { Migration, MigrationCLI, col, sql } from '@prisma/orm-postgres/migration';

export default class M extends Migration<Start, End> {
  override readonly startContractJson = startContract;
  override readonly endContractJson = endContract;

  override get operations() {
    return [
      this.dropColumn({ schema: 'public', table: 'card_translation', column: 'careerMeaning' }),
      this.dropColumn({ schema: 'public', table: 'card_translation', column: 'loveMeaning' }),
      this.dropColumn({ schema: 'public', table: 'card_translation', column: 'reversedMeaning' }),
      this.dropColumn({ schema: 'public', table: 'card_translation', column: 'uprightMeaning' }),
      this.addColumn({
        schema: 'public',
        table: 'card',
        column: col('planet', 'text', { codecRef: { codecId: 'pg/text@1' } }),
      }),
      this.addColumn({
        schema: 'public',
        table: 'card_translation',
        column: col('careerReversed', 'text', { codecRef: { codecId: 'pg/text@1' } }),
      }),
      this.addColumn({
        schema: 'public',
        table: 'card_translation',
        column: col('careerUpright', 'text', { codecRef: { codecId: 'pg/text@1' } }),
      }),
      this.addColumn({
        schema: 'public',
        table: 'card_translation',
        column: col('loveReversed', 'text', { codecRef: { codecId: 'pg/text@1' } }),
      }),
      this.addColumn({
        schema: 'public',
        table: 'card_translation',
        column: col('loveUpright', 'text', { codecRef: { codecId: 'pg/text@1' } }),
      }),
      this.addColumn({
        schema: 'public',
        table: 'card_translation',
        column: col('moodReversed', 'text', { codecRef: { codecId: 'pg/text@1' } }),
      }),
      this.addColumn({
        schema: 'public',
        table: 'card_translation',
        column: col('moodUpright', 'text', { codecRef: { codecId: 'pg/text@1' } }),
      }),
      this.addColumn({
        schema: 'public',
        table: 'card_translation',
        column: col('spiritualReversed', 'text', { codecRef: { codecId: 'pg/text@1' } }),
      }),
      this.addColumn({
        schema: 'public',
        table: 'card_translation',
        column: col('spiritualUpright', 'text', { codecRef: { codecId: 'pg/text@1' } }),
      }),
      this.addColumnWithTemporaryDefault({
        schema: 'public',
        table: 'card',
        column: 'element',
        type: 'text',
        temporaryDefault: sql`''`,
      }),
      this.addColumnWithTemporaryDefault({
        schema: 'public',
        table: 'card',
        column: 'yesNo',
        type: 'text',
        temporaryDefault: sql`''`,
      }),
      this.addColumnWithTemporaryDefault({
        schema: 'public',
        table: 'card',
        column: 'yesNoReversed',
        type: 'text',
        temporaryDefault: sql`''`,
      }),
      this.addColumnWithTemporaryDefault({
        schema: 'public',
        table: 'card',
        column: 'zodiacSigns',
        type: 'text[]',
        temporaryDefault: sql`'{}'`,
      }),
      this.addColumnWithTemporaryDefault({
        schema: 'public',
        table: 'card_translation',
        column: 'keywordsReversed',
        type: 'text[]',
        temporaryDefault: sql`'{}'`,
      }),
      this.addColumnWithTemporaryDefault({
        schema: 'public',
        table: 'card_translation',
        column: 'keywordsUpright',
        type: 'text[]',
        temporaryDefault: sql`'{}'`,
      }),
      this.addCheckConstraint({
        schema: 'public',
        table: 'card',
        constraint: 'card_zodiacSigns_elem_not_null_8fd166a6',
        expression: sql`array_position("zodiacSigns", NULL) IS NULL`,
      }),
      this.addCheckConstraint({
        schema: 'public',
        table: 'card_translation',
        constraint: 'card_translation_keywordsReversed_elem_not_null_e7d5370b',
        expression: sql`array_position("keywordsReversed", NULL) IS NULL`,
      }),
      this.addCheckConstraint({
        schema: 'public',
        table: 'card_translation',
        constraint: 'card_translation_keywordsUpright_elem_not_null_e90cb09a',
        expression: sql`array_position("keywordsUpright", NULL) IS NULL`,
      }),
    ];
  }
}

MigrationCLI.run(import.meta.url, M);
