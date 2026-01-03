import sqlite3 from "sqlite3";
import { open, Database } from "sqlite";

let db: Database | null = null;

export async function getDbInstance(): Promise<Database> {
  if (db) return db;

  db = await open({
    filename: "./database.sqlite",
    driver: sqlite3.Database,
  });

  console.log("Connected to SQLite database");
  return db;
}

export type { Database };
