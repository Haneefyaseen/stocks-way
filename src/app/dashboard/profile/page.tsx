import { getCurrentUser } from "@/lib/auth-server";

export const metadata = {
  title: "Profile",
};

export default async function ProfilePage() {
  const user = await getCurrentUser();
  if (!user) return null;

  const memberSince = new Date(user.createdAt).toLocaleDateString("en-US", {
    year: "numeric",
    month: "long",
    day: "numeric",
  });

  const initials = user.name
    .split(" ")
    .map((n) => n[0])
    .join("")
    .slice(0, 2)
    .toUpperCase();

  return (
    <div className="mx-auto max-w-2xl space-y-5">
      <div>
        <h1 className="text-lg font-semibold text-white">My Profile</h1>
        <p className="mt-1 text-sm text-zinc-500">Manage your account information.</p>
      </div>

      <div className="rounded-2xl border border-white/6 bg-[#1a1d26] p-8">
        <div className="flex items-center gap-5">
          <span className="flex h-16 w-16 items-center justify-center rounded-2xl bg-linear-to-br from-cyan-500/30 to-blue-600/30 text-xl font-bold text-cyan-400">
            {initials}
          </span>
          <div>
            <h2 className="text-xl font-semibold text-white">{user.name}</h2>
            <p className="text-sm text-zinc-500">{user.email}</p>
            <p className="mt-1 text-xs text-zinc-600">Member since {memberSince}</p>
          </div>
        </div>

        <dl className="mt-8 space-y-4 border-t border-white/5 pt-8">
          <div className="flex justify-between">
            <dt className="text-sm text-zinc-500">Full Name</dt>
            <dd className="text-sm font-medium text-white">{user.name}</dd>
          </div>
          <div className="flex justify-between">
            <dt className="text-sm text-zinc-500">Email Address</dt>
            <dd className="text-sm font-medium text-white">{user.email}</dd>
          </div>
          <div className="flex justify-between">
            <dt className="text-sm text-zinc-500">Account ID</dt>
            <dd className="text-sm font-medium text-zinc-400">#{user.id}</dd>
          </div>
          <div className="flex justify-between">
            <dt className="text-sm text-zinc-500">Plan</dt>
            <dd className="rounded-full bg-cyan-500/15 px-3 py-0.5 text-xs font-semibold text-cyan-400">
              Free
            </dd>
          </div>
        </dl>
      </div>
    </div>
  );
}
