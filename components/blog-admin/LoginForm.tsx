"use client";

import { useActionState } from "react";
import { loginBlogAdmin } from "@/app/admin/blogs/actions";
import type { BlogActionState } from "@/lib/blog-admin-types";

const initialState: BlogActionState = {};

type Props = {
  isConfigured: boolean;
  message?: string;
};

export function LoginForm({ isConfigured, message }: Props) {
  const [state, formAction, isPending] = useActionState(loginBlogAdmin, initialState);

  return (
    <section className="mx-auto w-full max-w-xl px-5 py-16 sm:px-8">
      <p className="font-mono text-xs uppercase tracking-[0.16em] text-muted">Private workspace</p>
      <h1 className="mt-4 font-serif text-4xl tracking-tight sm:text-5xl">Blog editor</h1>
      <p className="mt-4 max-w-lg text-sm leading-7 text-muted">
        Sign in with your GitHub account to write and publish posts. Only the owner account can
        access this editor.
      </p>

      {!isConfigured ? (
        <p className="mt-8 border-l-2 border-foreground pl-4 text-sm leading-6">
          Admin setup is incomplete. Add a private <code>BLOG_SESSION_SECRET</code> with at least
          32 characters to the server environment.
        </p>
      ) : (
        <form action={formAction} className="mt-8 space-y-5">
          <label className="block text-sm font-medium" htmlFor="github-token">
            Fine-grained GitHub token
          </label>
          <input
            autoComplete="off"
            className="min-h-12 w-full rounded-sm border bg-background px-3 text-sm outline-none transition focus-visible:ring-2 focus-visible:ring-foreground"
            id="github-token"
            name="token"
            required
            type="password"
          />
          <p className="text-xs leading-5 text-muted">
            The token is encrypted in a short-lived, HTTP-only session cookie and is never saved
            to the site or browser storage.
          </p>
          {(state.error || message) && (
            <p className="text-sm text-red-700 dark:text-red-300" role="alert">
              {state.error ?? message}
            </p>
          )}
          <button
            className="min-h-11 border border-foreground bg-foreground px-5 text-sm text-background transition hover:-translate-y-0.5 disabled:cursor-wait disabled:opacity-60"
            disabled={isPending}
            type="submit"
          >
            {isPending ? "Checking GitHub…" : "Continue with GitHub"}
          </button>
        </form>
      )}
    </section>
  );
}
