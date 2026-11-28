#!/usr/bin/env -S node
import type { Contract as Start } from '../../snapshots/7bf7dc45871f6fbd6b0b95e96075a7bb4e778521153d91b12dcd93a6b6404fab/contract';
import startContract from '../../snapshots/7bf7dc45871f6fbd6b0b95e96075a7bb4e778521153d91b12dcd93a6b6404fab/contract.json' with { type: 'json' };
import type { Contract as End } from '../../snapshots/c2a1e81a014da98eb6e994dad47826e302f32937922cd17ec97ccfaaa5feb5dc/contract';
import endContract from '../../snapshots/c2a1e81a014da98eb6e994dad47826e302f32937922cd17ec97ccfaaa5feb5dc/contract.json' with { type: 'json' };
import { Migration, MigrationCLI, sql } from '@prisma/orm-postgres/migration';

export default class M extends Migration<Start, End> {
  override readonly startContractJson = startContract;
  override readonly endContractJson = endContract;

  override get operations() {
    return [
      this.addCheckConstraint({
        schema: 'public',
        table: 'card',
        constraint: 'card_element_check_f5bc77bd',
        expression: sql`"element" IN ('fire', 'water', 'air', 'earth')`,
      }),
      this.addCheckConstraint({
        schema: 'public',
        table: 'card',
        constraint: 'card_yesNoReversed_check_51cd3737',
        expression: sql`"yesNoReversed" IN ('yes', 'no', 'maybe')`,
      }),
      this.addCheckConstraint({
        schema: 'public',
        table: 'card',
        constraint: 'card_yesNo_check_562c67d0',
        expression: sql`"yesNo" IN ('yes', 'no', 'maybe')`,
      }),
    ];
  }
}

MigrationCLI.run(import.meta.url, M);
