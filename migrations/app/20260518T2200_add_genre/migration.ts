#!/usr/bin/env -S node
import { Migration, MigrationCLI, addColumn } from '@prisma-next/target-postgres/migration';

export default class M extends Migration {
  override describe() {
    return {
      from: 'sha256:64692307267339803ca6cfb9fe6f5a3130a111e6ac9905fe9bfca5a9ee9d2793',
      to: 'sha256:c0ffeefeed0000000000genre000000000000000000000000000000000000aa',
    };
  }

  override get operations() {
    return [
      addColumn('public', 'book', {
        name: 'genre',
        typeSql: 'text',
        defaultSql: '',
        nullable: true,
      }),
    ];
  }
}

MigrationCLI.run(import.meta.url, M);
