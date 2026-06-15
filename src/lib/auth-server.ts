import { getSession } from "@/lib/auth";
import { findUserById } from "@/lib/users";
import { toSafeUser, type SafeUser } from "@/models/User";

export type { SafeUser };

export async function getCurrentUser(): Promise<SafeUser | null> {
  const session = await getSession();
  if (!session) return null;

  const user = await findUserById(session.userId);
  if (!user) return null;

  return toSafeUser(user);
}
