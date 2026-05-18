#!/usr/bin/env bun
import { readdirSync, readFileSync, statSync } from 'node:fs';
import path from 'node:path';

const ROOT = process.cwd();
const MIGRATIONS_DIR = path.join(ROOT, 'migrations', 'app');
const DB_HEAD_FILE = path.join(ROOT, '.ci', 'db-head.json');

type MigrationJson = { from: string | null; to: string };
type DbHead = { migration: string; hash: string };
type Migration = MigrationJson & { name: string };

function loadMigrations(): Migration[] {
  return readdirSync(MIGRATIONS_DIR)
    .filter((name) => !name.startsWith('.'))
    .filter((name) => statSync(path.join(MIGRATIONS_DIR, name)).isDirectory())
    .sort()
    .map((name) => {
      const json = JSON.parse(
        readFileSync(path.join(MIGRATIONS_DIR, name, 'migration.json'), 'utf-8'),
      ) as MigrationJson;
      return { name, from: json.from, to: json.to };
    });
}

function loadDbHead(): DbHead {
  return JSON.parse(readFileSync(DB_HEAD_FILE, 'utf-8'));
}

function nameByHash(migrations: Migration[], hash: string | null): string | null {
  if (!hash) return null;
  return migrations.find((m) => m.to === hash)?.name ?? null;
}

const migrations = loadMigrations();
const dbHead = loadDbHead();
const latest = migrations.at(-1);

if (!latest) {
  console.log('No migration packages found under migrations/app — nothing to apply.');
  process.exit(0);
}

if (latest.from === dbHead.hash) {
  console.log(
    `OK: database head is ${dbHead.migration}; plan continues with ${latest.name}.`,
  );
  process.exit(0);
}

const planStartsFrom =
  nameByHash(migrations, latest.from) ?? `unknown(${latest.from?.slice(7, 19)}…)`;

process.stderr.write(
  `Refusing to apply: target database is at migration ${dbHead.migration}, this plan starts from ${planStartsFrom}. Expected drift detected. Reconcile before deploy.\n`,
);
process.stderr.write('\n');
process.stderr.write(`  Offending migration package: migrations/app/${latest.name}\n`);
process.stderr.write(`  Database head hash:          ${dbHead.hash}\n`);
process.stderr.write(`  Plan start hash:             ${latest.from}\n`);
process.exit(1);
