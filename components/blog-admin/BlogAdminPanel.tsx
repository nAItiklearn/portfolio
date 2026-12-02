"use client";

import { useActionState, useState } from "react";
import { deleteBlogAdminPost, logoutBlogAdmin, saveBlogAdminPost } from "@/app/admin/blogs/actions";
import type { BlogPost } from "@/lib/blog-content";
import type { BlogActionState } from "@/lib/blog-admin-types";

const initialState: BlogActionState = {};

type Props = {
  posts: BlogPost[];
  saved: boolean;
};

function DeletePostControl({ post }: { post: BlogPost }) {
  const [isConfirming, setIsConfirming] = useState(false);
  const [state, formAction, isPending] = useActionState(deleteBlogAdminPost, initialState);

  if (!isConfirming) {
    return (
      <button
        className="min-h-10 px-3 text-xs text-muted underline decoration-subtle underline-offset-4 hover:text-foreground"
        onClick={() => setIsConfirming(true)}
        type="button"
      >
        Delete
      </button>
    );
  }

  return (
    <form action={formAction} className="flex flex-wrap items-center gap-2">
      <input name="slug" type="hidden" value={post.slug} />
      {state.error && (
        <p className="basis-full text-xs text-red-700 dark:text-red-300" role="alert">
          {state.error}
        </p>
      )}
      <button
        className="min-h-10 bg-foreground px-3 text-xs text-background disabled:opacity-60"
        disabled={isPending}
        type="submit"
      >
        {isPending ? "Deleting…" : "Confirm delete"}
      </button>
      <button
        className="min-h-10 px-3 text-xs text-muted underline underline-offset-4"
        onClick={() => setIsConfirming(false)}
        type="button"
      >
        Cancel
      </button>
    </form>
  );
}

export function BlogAdminPanel({ posts, saved }: Props) {
  const [editingSlug, setEditingSlug] = useState<string | null>(null);
  const [state, formAction, isPending] = useActionState(saveBlogAdminPost, initialState);
  const selectedPost = posts.find((post) => post.slug === editingSlug);

  return (
    <section className="mx-auto w-full max-w-6xl px-5 py-12 sm:px-8">
      <header className="flex flex-wrap items-end justify-between gap-5 border-b pb-6">
        <div>
          <p className="font-mono text-xs uppercase tracking-[0.16em] text-muted">Private workspace</p>
          <h1 className="mt-3 font-serif text-4xl tracking-tight sm:text-5xl">Blog editor</h1>
          <p className="mt-3 text-sm text-muted">
            {posts.length} {posts.length === 1 ? "post" : "posts"} · changes commit to your portfolio
            repository
          </p>
        </div>
        <form action={logoutBlogAdmin}>
          <button
            className="min-h-11 px-3 text-sm text-muted underline decoration-subtle underline-offset-4 hover:text-foreground"
            type="submit"
          >
            Sign out
          </button>
        </form>
      </header>

      {saved && (
        <p className="mt-6 border-l-2 border-foreground pl-4 text-sm leading-6" role="status">
          Changes committed. The site updates when the deployment for this commit finishes.
        </p>
      )}

      <div className="grid gap-12 py-10 lg:grid-cols-[minmax(0,0.8fr)_minmax(0,1.2fr)]">
        <section aria-labelledby="post-list-title">
          <div className="flex items-center justify-between gap-4">
            <h2 className="font-serif text-2xl" id="post-list-title">Posts</h2>
            <button
              className="min-h-10 border px-3 text-xs transition hover:bg-card"
              onClick={() => setEditingSlug(null)}
              type="button"
            >
              Write a post
            </button>
          </div>

          <ul className="mt-5 divide-y border-y">
            {posts.length === 0 ? (
              <li className="py-6 text-sm leading-6 text-muted">
                No posts yet. Start with a title, date, summary, and Markdown body.
              </li>
            ) : (
              posts.map((post) => (
                <li className="flex items-start justify-between gap-3 py-4" key={post.slug}>
                  <button
                    className="min-w-0 flex-1 text-left"
                    onClick={() => setEditingSlug(post.slug)}
                    type="button"
                  >
                    <span className="block font-medium leading-6">{post.title}</span>
                    <span className="mt-1 block font-mono text-[11px] text-muted">
                      /blogs/{post.slug}
                    </span>
                  </button>
                  <DeletePostControl post={post} />
                </li>
              ))
            )}
          </ul>
        </section>

        <section aria-labelledby="editor-title">
          <h2 className="font-serif text-2xl" id="editor-title">
            {selectedPost ? "Edit post" : "New post"}
          </h2>
          <form action={formAction} className="mt-5 space-y-5" key={selectedPost?.slug ?? "new-post"}>
            <input name="originalSlug" type="hidden" value={selectedPost?.slug ?? ""} />
            <div className="grid gap-5 sm:grid-cols-[1fr_11rem]">
              <label className="block text-sm font-medium">
                Title
                <input
                  autoComplete="off"
                  className="mt-2 min-h-11 w-full rounded-sm border bg-background px-3 text-sm outline-none focus-visible:ring-2 focus-visible:ring-foreground"
                  defaultValue={selectedPost?.title}
                  maxLength={120}
                  name="title"
                  required
                />
              </label>
              <label className="block text-sm font-medium">
                Publish date
                <input
                  className="mt-2 min-h-11 w-full rounded-sm border bg-background px-3 text-sm outline-none focus-visible:ring-2 focus-visible:ring-foreground"
                  defaultValue={selectedPost?.date ?? new Date().toISOString().slice(0, 10)}
                  name="date"
                  required
                  type="date"
                />
              </label>
            </div>

            <label className="block text-sm font-medium">
              URL slug
              <input
                autoComplete="off"
                className="mt-2 min-h-11 w-full rounded-sm border bg-background px-3 text-sm outline-none focus-visible:ring-2 focus-visible:ring-foreground"
                defaultValue={selectedPost?.slug}
                maxLength={80}
                name="slug"
                pattern="[a-z0-9]+(-[a-z0-9]+)*"
                placeholder="what-i-learned"
                required
              />
            </label>

            <label className="block text-sm font-medium">
              Short summary
              <input
                className="mt-2 min-h-11 w-full rounded-sm border bg-background px-3 text-sm outline-none focus-visible:ring-2 focus-visible:ring-foreground"
                defaultValue={selectedPost?.summary}
                maxLength={280}
                name="summary"
                required
              />
            </label>

            <label className="block text-sm font-medium">
              Post body <span className="font-normal text-muted">· Markdown supported</span>
              <textarea
                className="mt-2 min-h-80 w-full resize-y rounded-sm border bg-background px-3 py-3 font-mono text-sm leading-6 outline-none focus-visible:ring-2 focus-visible:ring-foreground"
                defaultValue={selectedPost?.content}
                maxLength={40_000}
                name="content"
                required
              />
            </label>

            {state.error && (
              <p className="text-sm text-red-700 dark:text-red-300" role="alert">
                {state.error}
              </p>
            )}

            <button
              className="min-h-11 border border-foreground bg-foreground px-5 text-sm text-background transition hover:-translate-y-0.5 disabled:cursor-wait disabled:opacity-60"
              disabled={isPending}
              type="submit"
            >
              {isPending ? "Saving to GitHub…" : selectedPost ? "Save changes" : "Publish post"}
            </button>
          </form>
        </section>
      </div>
    </section>
  );
}
