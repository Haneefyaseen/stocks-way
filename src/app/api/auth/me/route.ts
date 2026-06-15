import { NextResponse } from "next/server";
import { getSession } from "@/lib/auth";
import { findUserById } from "@/lib/users";
import { toSafeUser } from "@/models/User";

export async function GET() {
  try {
    const session = await getSession();
    if (!session) {
      return NextResponse.json({ success: true, data: { user: null } });
    }

    const user = await findUserById(session.userId);
    if (!user) {
      return NextResponse.json({ success: true, data: { user: null } });
    }

    return NextResponse.json({
      success: true,
      data: { user: toSafeUser(user) },
    });
  } catch (error) {
    console.error("GET /api/auth/me failed", error);
    return NextResponse.json(
      { success: false, message: "Could not fetch session." },
      { status: 500 },
    );
  }
}
