import { redirect } from "next/navigation";

import DashboardHeader from "@/components/DashboardHeader";
import { auth } from "@/auth";

export default async function DashboardPage() {
  const session = await auth();

  if (!session?.user) {
    redirect("/");
  }

  return (
    <div className="flex min-h-screen flex-col bg-one/5">
      <DashboardHeader email={session.user.email ?? ""} />

      <main className="mx-auto flex w-full max-w-5xl flex-1 flex-col gap-6 px-4 py-10">
        <div>
          <h1 className="text-2xl font-bold tracking-tight text-one">
            Welcome back{session.user.name ? `, ${session.user.name}` : ""}
          </h1>
          <p className="mt-1 text-sm text-one/50">
            Your files will live here.
          </p>
        </div>

        <div className="rounded-3xl border border-one/10 bg-white p-8 shadow-sm">
          <p className="text-sm text-one/50">
            Dashboard content coming soon.
          </p>
        </div>
      </main>
    </div>
  );
}
