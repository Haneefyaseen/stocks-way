import type { ResultSetHeader } from "mysql2";
import { initMysql, toSafeUser, type SafeUser, type UserRow } from "@/lib/mysql";

export async function findUserByEmail(email: string): Promise<UserRow | null> {
  const pool = await initMysql();
  const [rows] = await pool.query<UserRow[]>(
    "SELECT * FROM users WHERE email = ? LIMIT 1",
    [email.toLowerCase().trim()],
  );
  return rows[0] ?? null;
}

export async function findUserById(id: number): Promise<UserRow | null> {
  const pool = await initMysql();
  const [rows] = await pool.query<UserRow[]>(
    "SELECT * FROM users WHERE id = ? LIMIT 1",
    [id],
  );
  return rows[0] ?? null;
}

export async function createUser(
  name: string,
  email: string,
  passwordHash: string,
): Promise<SafeUser> {
  const pool = await initMysql();
  const normalizedEmail = email.toLowerCase().trim();
  const trimmedName = name.trim();

  const [result] = await pool.query<ResultSetHeader>(
    "INSERT INTO users (name, email, password_hash) VALUES (?, ?, ?)",
    [trimmedName, normalizedEmail, passwordHash],
  );

  const user = await findUserById(result.insertId);
  if (!user) {
    throw new Error("Failed to create user.");
  }
  return toSafeUser(user);
}
