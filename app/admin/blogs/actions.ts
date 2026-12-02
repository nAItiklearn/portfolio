"use server";

import { revalidatePath } from "next/cache";
import { redirect } from "next/navigation";
import {
  clearBlogAdminSession,
  getBlogAdminToken,
  setBlogAdminSession,
} from "@/lib/blog-admin-session";
import {
  deleteAdminBlogPost,
  saveAdminBlogPost,
  verifyBlogAdminToken,
} from "@/lib/blog-github";
import { parseBlogFormData } from "@/lib/blog-validation";
import type { BlogActionState } from "@/lib/blog-admin-types";

export async function loginBlogAdmin(
  _previousState: BlogActionState,
  formData: FormData,
): Promise<BlogActionState> {
  const tokenValue = formData.get("token");
  const token = typeof tokenValue === "string" ? tokenValue.trim() : "";
  if (token.length < 30 || token.length > 500) {
    return { error: "Enter a valid GitHub personal access token." };
  }

  try {
    const verification = await verifyBlogAdminToken(token);
    if (!verification.ok) return { error: verification.message };
    await setBlogAdminSession(token);
  } catch {
    return { error: "GitHub could not be reached. Please try signing in again." };
  }

  redirect("/admin/blogs");
}

export async function saveBlogAdminPost(
  _previousState: BlogActionState,
  formData: FormData,
): Promise<BlogActionState> {
  const token = await getBlogAdminToken();
  if (!token) return { error: "Your session expired. Sign in again to continue." };

  let verification: Awaited<ReturnType<typeof verifyBlogAdminToken>>;
  try {
    verification = await verifyBlogAdminToken(token);
  } catch {
    return { error: "GitHub could not verify your session. Please try again." };
  }
  if (!verification.ok) {
    await clearBlogAdminSession();
    return { error: "Your GitHub access changed. Sign in again with an authorized token." };
  }

  const parsed = parseBlogFormData(formData);
  if ("error" in parsed) return { error: parsed.error };

  try {
    await saveAdminBlogPost(token, parsed.post, parsed.originalSlug);
  } catch (error) {
    return {
      error: error instanceof Error ? error.message : "The post could not be saved.",
    };
  }

  revalidatePath("/blogs");
  revalidatePath(`/blogs/${parsed.post.slug}`);
  if (parsed.originalSlug) revalidatePath(`/blogs/${parsed.originalSlug}`);
  redirect("/admin/blogs?saved=1");
}

export async function deleteBlogAdminPost(
  _previousState: BlogActionState,
  formData: FormData,
): Promise<BlogActionState> {
  const token = await getBlogAdminToken();
  if (!token) return { error: "Your session expired. Sign in again to continue." };

  let verification: Awaited<ReturnType<typeof verifyBlogAdminToken>>;
  try {
    verification = await verifyBlogAdminToken(token);
  } catch {
    return { error: "GitHub could not verify your session. Please try again." };
  }
  if (!verification.ok) {
    await clearBlogAdminSession();
    return { error: "Your GitHub access changed. Sign in again with an authorized token." };
  }

  const slugValue = formData.get("slug");
  const slug = typeof slugValue === "string" ? slugValue : "";
  if (!/^[a-z0-9]+(?:-[a-z0-9]+)*$/.test(slug) || slug.length > 80) {
    return { error: "That post URL is invalid." };
  }

  try {
    await deleteAdminBlogPost(token, slug);
  } catch (error) {
    return {
      error: error instanceof Error ? error.message : "The post could not be deleted.",
    };
  }

  revalidatePath("/blogs");
  revalidatePath(`/blogs/${slug}`);
  redirect("/admin/blogs?saved=1");
}

export async function logoutBlogAdmin(): Promise<void> {
  await clearBlogAdminSession();
  redirect("/admin/blogs");
}
