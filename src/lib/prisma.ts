import "dotenv/config";
import postgres from "@prisma-next/postgres/runtime";

import type { DefaultModelRow } from "@prisma-next/sql-orm-client";

import type { Contract } from "../../prisma/contract.d";
import contractJson from "../../prisma/contract.json" with { type: "json" };

export const db = postgres<Contract>({
  contractJson,
  url: process.env["DATABASE_URL"],
});

type UserRow = DefaultModelRow<Contract, "User">;

function toStarterUser(user: Pick<UserRow, "id" | "email" | "name" | "createdAt">) {
  return {
    id: String(user.id),
    email: user.email,
    name: user.name ?? null,
    createdAt: user.createdAt,
  };
}

export async function listUsers(limit = 10) {

  const users = await db.orm.User.select("id", "email", "name", "createdAt").take(limit).all();

  return users.map(toStarterUser);

}

export type StarterUser = Awaited<ReturnType<typeof listUsers>>[number];

export default db;
