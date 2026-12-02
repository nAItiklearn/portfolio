import type { Metadata } from "next";
import { ArrowUpRight, PenLine } from "lucide-react";
import Link from "next/link";
import { EmptyState, PageHeader, Row, Spacer } from "@/components/layout";
import { getBlogPosts } from "@/lib/blog-content";

export const metadata: Metadata = {
  title: "Writing & Media",
  description: "Thoughts, notes, and things I've learned along the way.",
};

function formatDate(date: string) {
  const d = new Date(`${date}T00:00:00Z`);
  if (Number.isNaN(d.getTime())) return date;
  return d.toLocaleDateString("en-US", { month: "short", day: "numeric", year: "numeric", timeZone: "UTC" });
}

export default function BlogsPage() {
  const posts = getBlogPosts();

  return (
    <>
      <PageHeader title="Writing & Media" description="Thoughts, notes, and things I've learned along the way." />
      <Spacer />
      {posts.length === 0 ? (
        <Row>
          <EmptyState
            icon={<PenLine className="size-5" strokeWidth={1.75} />}
            title="No posts yet"
            text="Writing is on the way — check back soon."
          />
        </Row>
      ) : (
        posts.map((post) => (
          <Row key={post.slug} innerClassName="px-0 sm:px-0">
            <Link
              href={`/blogs/${post.slug}`}
              className="group block px-5 py-6 transition-colors hover:bg-card sm:px-6"
            >
              <div className="flex items-start justify-between gap-4">
                <h2 className="text-lg font-medium leading-snug">{post.title}</h2>
                <ArrowUpRight className="mt-1 size-4 shrink-0 text-subtle transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:text-foreground" />
              </div>
              <p className="mt-1 font-mono text-xs text-subtle">{formatDate(post.date)}</p>
              <p className="mt-3 text-[15px] leading-relaxed text-muted">{post.summary}</p>
            </Link>
          </Row>
        ))
      )}
    </>
  );
}
