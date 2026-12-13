"use client";

import { signOut } from "next-auth/react";

export default function DashboardHeader({ email }: { email: string }) {
  return (
    <header className="border-b border-one/10 bg-white/80 backdrop-blur">
      <div className="mx-auto flex h-16 w-full max-w-5xl items-center justify-between px-4">
        <div className="flex items-center gap-2">
          <div className="flex h-8 w-8 items-center justify-center rounded-xl bg-three text-sm font-bold text-one">
            d
          </div>
          <span className="text-lg font-bold tracking-tight text-one">
            droplet
          </span>
        </div>

        <div className="flex items-center gap-4">
          <span className="hidden text-sm text-one/60 sm:block">{email}</span>
          <button
            type="button"
            onClick={() => signOut({ callbackUrl: "/" })}
            className="rounded-xl border border-one/15 px-4 py-2 text-sm font-semibold text-one transition hover:bg-one/5"
          >
            Sign out
          </button>
        </div>
      </div>
    </header>
  );
}
