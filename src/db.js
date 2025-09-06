// src/db.js
import Database from 'better-sqlite3';
import path from 'path';
import { fileURLToPath } from 'url';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const dbPath = path.join(__dirname, '..', 'jokes.sqlite');
const db = new Database(dbPath);

// Create table if not exists
const create = `CREATE TABLE IF NOT EXISTS jokes (
        id INTEGER PRIMARY KEY,
        type TEXT,
        setup TEXT NOT NULL,
        punchline TEXT NOT NULL
    );`;
db.exec(create);

export default db;