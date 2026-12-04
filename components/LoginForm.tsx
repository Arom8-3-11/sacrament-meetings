"use client";

import { useActionState } from "react";
import { authenticate } from "@/lib/auth-actions";
import type { LoginState } from "@/lib/auth-actions";

const initialState: LoginState = { error: null };
const inputClassName =
  "mt-1 block w-full rounded-lg border border-[var(--color-line)] bg-white px-3 py-2 text-[var(--color-ink)] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--color-primary)]";

export default function LoginForm({ callbackUrl }: { callbackUrl: string }) {
  const [state, formAction, isPending] = useActionState(authenticate, initialState);

  return (
    <form action={formAction} className="mt-8 space-y-5">
      {state.error && (
        <p role="alert" className="rounded-lg bg-red-50 p-3 text-sm text-red-800">
          {state.error}
        </p>
      )}
      <input type="hidden" name="redirectTo" value={callbackUrl} />
      <div>
        <label htmlFor="username" className="font-medium">Username</label>
        <input
          autoComplete="username"
          className={inputClassName}
          id="username"
          name="username"
          required
          type="text"
        />
      </div>
      <div>
        <label htmlFor="password" className="font-medium">Password</label>
        <input
          autoComplete="current-password"
          className={inputClassName}
          id="password"
          name="password"
          required
          type="password"
        />
      </div>
      <button
        className="w-full rounded-full bg-[var(--color-primary)] px-5 py-3 font-semibold text-white hover:bg-[var(--color-primary-hover)] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--color-primary)] disabled:cursor-wait disabled:opacity-70"
        disabled={isPending}
        type="submit"
      >
        {isPending ? "Signing in…" : "Sign in"}
      </button>
    </form>
  );
}
