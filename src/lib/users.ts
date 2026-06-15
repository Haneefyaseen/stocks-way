import { connectToDatabase } from "@/lib/mongodb";
import { toSafeUser, User, type SafeUser, type UserDocument } from "@/models/User";
import mongoose from "mongoose";

export type { SafeUser };

export async function findUserByEmail(email: string): Promise<(UserDocument & { _id: mongoose.Types.ObjectId }) | null> {
  await connectToDatabase();
  const user = await User.findOne({ email: email.toLowerCase().trim() }).lean();
  return user as (UserDocument & { _id: mongoose.Types.ObjectId }) | null;
}

export async function findUserById(id: string): Promise<(UserDocument & { _id: mongoose.Types.ObjectId }) | null> {
  if (!mongoose.Types.ObjectId.isValid(id)) {
    return null;
  }
  await connectToDatabase();
  const user = await User.findById(id).lean();
  return user as (UserDocument & { _id: mongoose.Types.ObjectId }) | null;
}

export async function createUser(
  name: string,
  email: string,
  passwordHash: string,
): Promise<SafeUser> {
  await connectToDatabase();
  const user = await User.create({
    name: name.trim(),
    email: email.toLowerCase().trim(),
    passwordHash,
  });
  return toSafeUser(user);
}
