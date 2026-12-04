import type { Metadata } from "next";
import { redirect } from "next/navigation";
import { connection } from "next/server";
import LoginForm from "@/components/LoginForm";
import { auth } from "@/auth";

export const metadata: Metadata = {
  title: "Leader sign in",
  description: "Sign in to manage sacrament meeting schedules and details.",
};

export const instant = false;

interface LoginPageProps {
  searchParams: Promise<{ callbackUrl?: string | string[] }>;
}

export default async function LoginPage({ searchParams }: LoginPageProps) {
  await connection();
  const session = await auth();
  if (session?.user) {
    redirect("/meetings");
  }

  const { callbackUrl } = await searchParams;
  const requestedUrl =
    typeof callbackUrl === "string" &&
    callbackUrl.startsWith("/") &&
    !callbackUrl.startsWith("//")
      ? callbackUrl
      : "/meetings";

  return (
    <main className="mx-auto w-full max-w-md px-5 py-12 sm:px-8 sm:py-16">
      <section className="rounded-2xl border border-[var(--color-line)] bg-white p-6 shadow-sm sm:p-8">
        <p className="text-sm font-semibold uppercase tracking-[0.18em] text-[var(--color-primary)]">
          Leader tools
        </p>
        <h1 className="mt-3 font-[family-name:var(--font-playfair)] text-3xl font-semibold text-[var(--color-ink)]">
          Sign in
        </h1>
        <p className="mt-2 text-sm leading-6 text-[var(--color-muted)]">
          Sign in with your bishopric account to manage meeting schedules and details.
        </p>
        <LoginForm callbackUrl={requestedUrl} />
      </section>
    </main>
  );
}
