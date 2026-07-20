import { drizzle } from "drizzle-orm/postgres-js";
import postgres from "postgres";
import * as schema from "./schema";

function createDatabase() {
  const url = process.env.DATABASE_URL;
  if (!url) {
    throw new Error("DATABASE_URL is missing. Add it only when this product needs stored data.");
  }

  const client = postgres(url, {
    prepare: false,
    max: process.env.NODE_ENV === "production" ? 10 : 1,
  });

  return drizzle({
    client,
    schema,
    casing: "snake_case",
  });
}

type Database = ReturnType<typeof createDatabase>;

const globalForDatabase = globalThis as typeof globalThis & {
  ideaDatabase?: Database;
};

export function getDatabase(): Database {
  globalForDatabase.ideaDatabase ??= createDatabase();
  return globalForDatabase.ideaDatabase;
}

export type { Database };
