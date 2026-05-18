#!/usr/bin/env -S node
import {
  Migration,
  MigrationCLI,
  addForeignKey,
  createIndex,
  createTable,
} from '@prisma-next/target-postgres/migration';

export default class M extends Migration {
  override describe() {
    return {
      from: null,
      to: 'sha256:64692307267339803ca6cfb9fe6f5a3130a111e6ac9905fe9bfca5a9ee9d2793',
    };
  }

  override get operations() {
    return [
      createTable(
        'public',
        'author',
        [
          { name: 'bio', typeSql: 'text', defaultSql: '', nullable: true },
          { name: 'id', typeSql: 'character(36)', defaultSql: '', nullable: false },
          { name: 'name', typeSql: 'text', defaultSql: '', nullable: false },
        ],
        { columns: ['id'] },
      ),
      createTable(
        'public',
        'book',
        [
          {
            name: 'addedAt',
            typeSql: 'timestamptz',
            defaultSql: 'DEFAULT (now())',
            nullable: false,
          },
          { name: 'authorId', typeSql: 'text', defaultSql: '', nullable: false },
          { name: 'id', typeSql: 'character(36)', defaultSql: '', nullable: false },
          { name: 'title', typeSql: 'text', defaultSql: '', nullable: false },
        ],
        { columns: ['id'] },
      ),
      createIndex('public', 'book', 'book_authorId_idx', ['authorId']),
      addForeignKey('public', 'book', {
        name: 'book_authorId_fkey',
        columns: ['authorId'],
        references: { table: 'author', columns: ['id'] },
        onDelete: 'restrict',
      }),
    ];
  }
}

MigrationCLI.run(import.meta.url, M);
