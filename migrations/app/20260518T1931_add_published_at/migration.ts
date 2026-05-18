#!/usr/bin/env -S node
import { Migration, MigrationCLI, addColumn } from '@prisma-next/target-postgres/migration';

export default class M extends Migration {
  override describe() {
    return {
      from: 'sha256:64692307267339803ca6cfb9fe6f5a3130a111e6ac9905fe9bfca5a9ee9d2793',
      to: 'sha256:7d942a3df199fd9480a229c2766a2477152c8a92ab23772ca201f995ee11ffbc',
    };
  }

  override get operations() {
    return [
      addColumn('public', 'book', {
        name: 'publishedAt',
        typeSql: 'timestamptz',
        defaultSql: '',
        nullable: true,
      }),
    ];
  }
}

MigrationCLI.run(import.meta.url, M);
