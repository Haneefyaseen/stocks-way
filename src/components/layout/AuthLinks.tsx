"use client";

import Link from "next/link";
import { useRouter } from "next/navigation";
import { useEffect, useState } from "react";

type AuthUser = {
  id: string;
  name: string;
  email: string;
};

export function AuthLinks() {
  const router = useRouter();
  const [user, setUser] = useState<AuthUser | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetch("/api/auth/me")
      .then((res) => res.json())
      .then((json: { data?: { user: AuthUser | null } }) => {
        setUser(json.data?.user ?? null);
      })
      .catch(() => setUser(null))
      .finally(() => setLoading(false));
  }, []);

  async function handleLogout() {
    await fetch("/api/auth/logout", { method: "POST" });
    setUser(null);
    router.push("/login");
    router.refresh();
  }

  if (loading) {
    return (
      <div className="hidden h-9 w-24 animate-pulse rounded-lg bg-white/5 md:block" />
    );
  }

  if (user) {
    return (
      <>
        <Link
          href="/dashboard"
          className="hidden rounded-lg px-4 py-2 text-sm font-medium text-zinc-300 transition-colors hover:text-white md:block"
        >
          Dashboard
        </Link>
        <button
          type="button"
          onClick={handleLogout}
          className="hidden rounded-lg px-4 py-2 text-sm font-medium text-zinc-300 transition-colors hover:text-white md:block"
        >
          Log out
        </button>
      </>
    );
  }

  return (
    <>
      <Link
        href="/login"
        className="hidden rounded-lg px-4 py-2 text-sm font-medium text-zinc-300 transition-colors hover:text-white md:block"
      >
        Log in
      </Link>
      <Link
        href="/register"
        className="hidden rounded-xl bg-linear-to-r from-emerald-500 to-cyan-500 px-5 py-2.5 text-sm font-semibold text-white shadow-lg shadow-emerald-500/25 transition-all hover:shadow-emerald-500/40 hover:brightness-110 md:block"
      >
        Get Started
      </Link>
    </>
  );
}

export function MobileAuthLinks({ onNavigate }: { onNavigate: () => void }) {
  const router = useRouter();
  const [user, setUser] = useState<AuthUser | null>(null);

  useEffect(() => {
    fetch("/api/auth/me")
      .then((res) => res.json())
      .then((json: { data?: { user: AuthUser | null } }) => {
        setUser(json.data?.user ?? null);
      })
      .catch(() => setUser(null));
  }, []);

  async function handleLogout() {
    await fetch("/api/auth/logout", { method: "POST" });
    setUser(null);
    onNavigate();
    router.push("/login");
    router.refresh();
  }

  if (user) {
    return (
      <>
        <Link
          href="/dashboard"
          onClick={onNavigate}
          className="rounded-lg px-4 py-3 text-center text-sm font-medium text-emerald-400 hover:bg-white/5"
        >
          Dashboard
        </Link>
        <p className="px-4 py-2 text-center text-sm text-zinc-400">
          Signed in as <span className="text-white">{user.name}</span>
        </p>
        <button
          type="button"
          onClick={handleLogout}
          className="rounded-lg px-4 py-3 text-center text-sm font-medium text-zinc-300 hover:bg-white/5"
        >
          Log out
        </button>
      </>
    );
  }

  return (
    <>
      <Link
        href="/login"
        onClick={onNavigate}
        className="rounded-lg px-4 py-3 text-center text-sm font-medium text-zinc-300 hover:bg-white/5"
      >
        Log in
      </Link>
      <Link
        href="/register"
        onClick={onNavigate}
        className="rounded-xl bg-linear-to-r from-emerald-500 to-cyan-500 px-4 py-3 text-center text-sm font-semibold text-white"
      >
        Get Started
      </Link>
    </>
  );
}
