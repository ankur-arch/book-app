import { db } from "../src/lib/prisma";

const seedUsers = [
  { email: "alice@prisma.io", name: "Alice" },
  { email: "bob@prisma.io", name: "Bob" },
  { email: "carol@prisma.io", name: "Carol" },
];

let createdCount = 0;

try {
  for (const user of seedUsers) {
    const existingUser = await db.orm.User.where({ email: user.email }).first();
    if (!existingUser) {
      createdCount += await db.orm.User.createCount([user]);
    }
  }

  console.log(`Seeded ${createdCount} user${createdCount === 1 ? "" : "s"}.`);
} finally {
  await db.runtime().close();
}

