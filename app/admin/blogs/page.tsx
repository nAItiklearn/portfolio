import type { Metadata } from "next";
import { BlogAdminPanel } from "@/components/blog-admin/BlogAdminPanel";
import { LoginForm } from "@/components/blog-admin/LoginForm";
import {
  getBlogAdminToken,
  isBlogAdminConfigured,
} from "@/lib/blog-admin-session";
import { getAdminBlogPosts, verifyBlogAdminToken } from "@/lib/blog-github";
import type { BlogPost } from "@/lib/blog-content";

export const metadata: Metadata = {
  title: "Blog editor",
  robots: { index: false, follow: false },
};

export const dynamic = "force-dynamic";

type Props = {
  searchParams: Promise<{ saved?: string }>;
};

export default async function BlogAdminPage({ searchParams }: Props) {
  const token = await getBlogAdminToken();
  if (!token) {
    return (
      <LoginForm
        isConfigured={isBlogAdminConfigured()}
        message={!isBlogAdminConfigured() ? undefined : "Sign in with your GitHub token to continue."}
      />
    );
  }

  let posts: BlogPost[] | null = null;
  let errorMessage: string | undefined;
  try {
    const verification = await verifyBlogAdminToken(token);
    if (!verification.ok) {
      errorMessage = verification.message;
    } else {
      posts = await getAdminBlogPosts(token);
    }
  } catch {
    errorMessage = "GitHub could not load your posts. Check your connection and sign in again.";
  }

  if (!posts) {
    return <LoginForm isConfigured={isBlogAdminConfigured()} message={errorMessage} />;
  }

  const { saved } = await searchParams;
  return <BlogAdminPanel posts={posts} saved={saved === "1"} />;
}
