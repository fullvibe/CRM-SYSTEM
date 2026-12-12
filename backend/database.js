import initSqlJs from "sql.js";
import fs from "node:fs";

const SQL = await initSqlJs();

const dbPath = new URL("./database.sqlite", import.meta.url);

const db = fs.existsSync(dbPath)
  ? new SQL.Database(fs.readFileSync(dbPath))
  : new SQL.Database();

db.run(`
    CREATE TABLE IF NOT EXISTS clients (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    name TEXT NOT NULL,
    phone TEXT, 
    email TEXT
    )
    `);
db.run(`
    CREATE TABLE IF NOT EXISTS requests (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    title TEXT NOT NULL,
    status TEXT NOT NULL DEFAULT "new", 
    created_at TEXT NOT NULL DEFAULT CURRENT_TIMESTAMP,
    client_id INTEGER NOT NULL,

    FOREIGN KEY (client_id) REFERENCES clients(id)
    )
    `);

export function query(sql, params = []) {
  const stmt = db.prepare(sql);

  try {
    stmt.bind(params);

    const rows = [];

    while (stmt.step()) {
      rows.push(stmt.getAsObject());
    }

    return rows;
  } finally {
    stmt.free();
  }
}

export function saveDatabase() {
  fs.writeFileSync(dbPath, db.export());
}

export default db;
