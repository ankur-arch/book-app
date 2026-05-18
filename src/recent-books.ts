import { db } from "./lib/prisma";

export async function getRecentBooks() {
  const oneWeekAgo = new Date(Date.now() - 7 * 24 * 60 * 60 * 1000);

  const books = await db.orm.Book
    .where((b) => b.addedAt.gte(oneWeekAgo))
    .include("author", (author) => author)
    .orderBy((b) => b.addedAt.desc())
    .all();

  return books;
}
