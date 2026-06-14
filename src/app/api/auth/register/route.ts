import { NextResponse } from "next/server";
import { hashPassword } from "@/lib/auth";
import { DatabaseConnectionError, getDatabaseErrorMessage } from "@/lib/mysql";
import { createUser, findUserByEmail } from "@/lib/users";

export async function POST(request: Request) {
  try {
    const body = (await request.json()) as {
      name?: string;
      email?: string;
      password?: string;
    };

    const name = body.name?.trim();
    const email = body.email?.trim();
    const password = body.password;

    if (!name || !email || !password) {
      return NextResponse.json(
        { success: false, message: "Name, email, and password are required." },
        { status: 400 },
      );
    }

    if (password.length < 8) {
      return NextResponse.json(
        { success: false, message: "Password must be at least 8 characters." },
        { status: 400 },
      );
    }

    const existing = await findUserByEmail(email);
    if (existing) {
      return NextResponse.json(
        { success: false, message: "An account with this email already exists." },
        { status: 409 },
      );
    }

    const passwordHash = await hashPassword(password);
    const user = await createUser(name, email, passwordHash);

    return NextResponse.json(
      { success: true, data: { user } },
      { status: 201 },
    );
  } catch (error) {
    console.error("POST /api/auth/register failed", error);
    const status = error instanceof DatabaseConnectionError ? 503 : 500;
    return NextResponse.json(
      { success: false, message: getDatabaseErrorMessage(error) },
      { status },
    );
  }
}
