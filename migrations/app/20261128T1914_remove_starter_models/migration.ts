#!/usr/bin/env -S node
import type { Contract as End } from '../../snapshots/7bf7dc45871f6fbd6b0b95e96075a7bb4e778521153d91b12dcd93a6b6404fab/contract';
import endContract from '../../snapshots/7bf7dc45871f6fbd6b0b95e96075a7bb4e778521153d91b12dcd93a6b6404fab/contract.json' with { type: 'json' };
import type { Contract as Start } from '../../snapshots/959d48750cdbad16ce2fed370c182af2c935abd7e79218f8f4bde5048a774f05/contract';
import startContract from '../../snapshots/959d48750cdbad16ce2fed370c182af2c935abd7e79218f8f4bde5048a774f05/contract.json' with { type: 'json' };
import { Migration, MigrationCLI } from '@prisma/orm-postgres/migration';

export default class M extends Migration<Start, End> {
  override readonly startContractJson = startContract;
  override readonly endContractJson = endContract;

  override get operations() {
    return [
      this.dropTable({ schema: 'public', table: 'Post' }),
      this.dropTable({ schema: 'public', table: 'User' }),
    ];
  }
}

MigrationCLI.run(import.meta.url, M);
