import { NextResponse } from "next/server";
import {
  createSessionToken,
  setSessionCookie,
  verifyPassword,
} from "@/lib/auth";
import { toSafeUser, DatabaseConnectionError, getDatabaseErrorMessage } from "@/lib/mysql";
import { findUserByEmail } from "@/lib/users";

export async function POST(request: Request) {
  try {
    const body = (await request.json()) as {
      email?: string;
      password?: string;
    };

    const email = body.email?.trim();
    const password = body.password;

    if (!email || !password) {
      return NextResponse.json(
        { success: false, message: "Email and password are required." },
        { status: 400 },
      );
    }

    const user = await findUserByEmail(email);
    if (!user) {
      return NextResponse.json(
        { success: false, message: "Invalid email or password." },
        { status: 401 },
      );
    }

    const valid = await verifyPassword(password, user.password_hash);
    if (!valid) {
      return NextResponse.json(
        { success: false, message: "Invalid email or password." },
        { status: 401 },
      );
    }

    const safeUser = toSafeUser(user);
    const token = await createSessionToken(safeUser);
    await setSessionCookie(token);

    return NextResponse.json({ success: true, data: { user: safeUser } });
  } catch (error) {
    console.error("POST /api/auth/login failed", error);
    const status = error instanceof DatabaseConnectionError ? 503 : 500;
    return NextResponse.json(
      { success: false, message: getDatabaseErrorMessage(error) },
      { status },
    );
  }
}
