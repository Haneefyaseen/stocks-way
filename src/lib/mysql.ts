import mysql, { type Pool, type RowDataPacket } from "mysql2/promise";

const MYSQL_HOST = process.env.MYSQL_HOST || "127.0.0.1";
const MYSQL_PORT = Number(process.env.MYSQL_PORT || 3306);
const MYSQL_USER = process.env.MYSQL_USER || "root";
const MYSQL_PASSWORD = process.env.MYSQL_PASSWORD || "";
const MYSQL_DATABASE = process.env.MYSQL_DATABASE || "stocks_way";

export class DatabaseConnectionError extends Error {
  constructor(message: string) {
    super(message);
    this.name = "DatabaseConnectionError";
  }
}

function isConnectionError(error: unknown): boolean {
  if (!error || typeof error !== "object") return false;
  const err = error as { code?: string };
  return (
    err.code === "ECONNREFUSED" ||
    err.code === "ENOTFOUND" ||
    err.code === "ETIMEDOUT" ||
    err.code === "ER_ACCESS_DENIED_ERROR"
  );
}

export function getDatabaseErrorMessage(error: unknown): string {
  if (error instanceof DatabaseConnectionError) {
    return error.message;
  }
  if (isConnectionError(error)) {
    return (
      "Cannot connect to MySQL. Make sure MySQL is running on " +
      `${MYSQL_HOST}:${MYSQL_PORT}, then restart the dev server. ` +
      "See .env.example for required environment variables."
    );
  }
  return "Database error. Please try again.";
}

type MysqlCache = {
  pool: Pool | null;
  initialized: boolean;
};

declare global {
  var mysqlCache: MysqlCache | undefined;
}

const cached: MysqlCache = global.mysqlCache || { pool: null, initialized: false };

if (!global.mysqlCache) {
  global.mysqlCache = cached;
}

export function getPool(): Pool {
  if (!cached.pool) {
    cached.pool = mysql.createPool({
      host: MYSQL_HOST,
      port: MYSQL_PORT,
      user: MYSQL_USER,
      password: MYSQL_PASSWORD,
      database: MYSQL_DATABASE,
      waitForConnections: true,
      connectionLimit: 10,
      queueLimit: 0,
    });
  }
  return cached.pool;
}

async function ensureDatabaseExists() {
  const bootstrap = mysql.createPool({
    host: MYSQL_HOST,
    port: MYSQL_PORT,
    user: MYSQL_USER,
    password: MYSQL_PASSWORD,
    waitForConnections: true,
    connectionLimit: 1,
  });

  try {
    await bootstrap.query(`CREATE DATABASE IF NOT EXISTS \`${MYSQL_DATABASE}\``);
  } catch (error) {
    if (isConnectionError(error)) {
      throw new DatabaseConnectionError(getDatabaseErrorMessage(error));
    }
    throw error;
  } finally {
    await bootstrap.end();
  }
}

async function ensureUsersTable() {
  const pool = getPool();
  await pool.query(`
    CREATE TABLE IF NOT EXISTS users (
      id INT AUTO_INCREMENT PRIMARY KEY,
      name VARCHAR(255) NOT NULL,
      email VARCHAR(255) NOT NULL UNIQUE,
      password_hash VARCHAR(255) NOT NULL,
      created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
      updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP
    )
  `);
}

export async function initMysql() {
  if (cached.initialized) return getPool();

  try {
    await ensureDatabaseExists();
    await ensureUsersTable();
    cached.initialized = true;
    return getPool();
  } catch (error) {
    if (isConnectionError(error)) {
      throw new DatabaseConnectionError(getDatabaseErrorMessage(error));
    }
    throw error;
  }
}

export type UserRow = RowDataPacket & {
  id: number;
  name: string;
  email: string;
  password_hash: string;
  created_at: Date;
  updated_at: Date;
};

export type SafeUser = {
  id: number;
  name: string;
  email: string;
  createdAt: string;
};

export function toSafeUser(row: UserRow): SafeUser {
  return {
    id: row.id,
    name: row.name,
    email: row.email,
    createdAt: row.created_at.toISOString(),
  };
}
