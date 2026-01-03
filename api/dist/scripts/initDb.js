"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.initDb = initDb;
const db_1 = require("../infrastructure/db");
async function initDb() {
    const db = await (0, db_1.getDbInstance)();
    // Clean existing tables
    await db.exec(`DROP TABLE IF EXISTS items`);
    console.log("Database tables cleaned");
    // Create tables
    await db.exec(`
    CREATE TABLE IF NOT EXISTS items (
      id INTEGER PRIMARY KEY AUTOINCREMENT,
      name TEXT
    )
  `);
    console.log("Database tables initialized");
    // Insert sample data
    await db.exec(`
    INSERT INTO items (name) VALUES
    ('Item 1'),
    ('Item 2'),
    ('Item 3')
  `);
    console.log("Sample data inserted");
}
initDb().catch(console.error);
