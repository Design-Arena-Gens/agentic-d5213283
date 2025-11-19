"use client";

import { useSession, signOut } from "next-auth/react";

export function Header() {
  const { data: session } = useSession();

  return (
    <header className="flex items-center justify-between border-b bg-white px-6 py-3">
      <div className="font-medium">Welcome{session?.user?.name ? `, ${session.user.name}` : " to Finora"}</div>
      <div className="flex items-center gap-3">
        {session?.user ? (
          <button
            className="rounded-md bg-[color:var(--primary)] px-3 py-2 text-white hover:opacity-90"
            onClick={() => signOut({ callbackUrl: "/login" })}
          >
            Sign out
          </button>
        ) : null}
      </div>
    </header>
  );
}
