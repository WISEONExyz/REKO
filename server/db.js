import fs from "node:fs";
import path from "node:path";
import Database from "better-sqlite3";
const dataDir = path.resolve("data");
fs.mkdirSync(dataDir, { recursive: true });
const db = new Database(process.env.REKO_DB_PATH || path.join(dataDir, "reko.sqlite"));
db.pragma("journal_mode = WAL");
db.exec(`
  CREATE TABLE IF NOT EXISTS users (id TEXT PRIMARY KEY, name TEXT NOT NULL, email TEXT NOT NULL UNIQUE, created_at TEXT NOT NULL);
  CREATE TABLE IF NOT EXISTS collectors (id TEXT PRIMARY KEY, name TEXT NOT NULL, email TEXT NOT NULL UNIQUE, password_hash TEXT NOT NULL, created_at TEXT NOT NULL);
  CREATE TABLE IF NOT EXISTS wallets (id TEXT PRIMARY KEY, user_id TEXT NOT NULL UNIQUE REFERENCES users(id), balance REAL NOT NULL DEFAULT 0, currency TEXT NOT NULL DEFAULT 'NGN', status TEXT NOT NULL DEFAULT 'active', created_at TEXT NOT NULL);
  CREATE TABLE IF NOT EXISTS pickups (id TEXT PRIMARY KEY, user_id TEXT NOT NULL REFERENCES users(id), material TEXT NOT NULL, weight REAL NOT NULL, location TEXT NOT NULL, estimated_payout REAL NOT NULL DEFAULT 0, collector_estimate REAL, status TEXT NOT NULL DEFAULT 'requested', released_at TEXT, created_at TEXT NOT NULL);
  CREATE TABLE IF NOT EXISTS notifications (id TEXT PRIMARY KEY, user_id TEXT REFERENCES users(id), collector_id TEXT REFERENCES collectors(id), pickup_id TEXT REFERENCES pickups(id), type TEXT NOT NULL, title TEXT NOT NULL, message TEXT NOT NULL, read INTEGER NOT NULL DEFAULT 0, created_at TEXT NOT NULL);
  CREATE TABLE IF NOT EXISTS transactions (id TEXT PRIMARY KEY, wallet_id TEXT NOT NULL REFERENCES wallets(id), type TEXT NOT NULL CHECK(type IN ('credit', 'debit')), amount REAL NOT NULL, description TEXT NOT NULL, reference TEXT NOT NULL UNIQUE, balance REAL NOT NULL, created_at TEXT NOT NULL);
`);
const columns = db.prepare("PRAGMA table_info(pickups)").all().map((column) => column.name);
const migrations = [
  ["collector_id", "ALTER TABLE pickups ADD COLUMN collector_id TEXT REFERENCES collectors(id)"],
  ["estimate_submitted_at", "ALTER TABLE pickups ADD COLUMN estimate_submitted_at TEXT"],
  ["estimate_approved_at", "ALTER TABLE pickups ADD COLUMN estimate_approved_at TEXT"],
  ["completed_at", "ALTER TABLE pickups ADD COLUMN completed_at TEXT"],
];
for (const [name, sql] of migrations) if (!columns.includes(name)) db.exec(sql);
export default db;