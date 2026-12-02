import type { BlogPost } from "@/lib/blog-content";

const SLUG_PATTERN = /^[a-z0-9]+(?:-[a-z0-9]+)*$/;
const DATE_PATTERN = /^\d{4}-\d{2}-\d{2}$/;
const MAX_TITLE_LENGTH = 120;
const MAX_SUMMARY_LENGTH = 280;
const MAX_CONTENT_LENGTH = 40_000;

export type BlogFormResult =
  | { post: BlogPost; originalSlug: string | null }
  | { error: string };

function getFormString(formData: FormData, key: string): string {
  const value = formData.get(key);
  return typeof value === "string" ? value.trim() : "";
}

function isDate(value: string): boolean {
  if (!DATE_PATTERN.test(value)) return false;

  const date = new Date(`${value}T00:00:00.000Z`);
  return !Number.isNaN(date.getTime()) && date.toISOString().slice(0, 10) === value;
}

export function parseBlogFormData(formData: FormData): BlogFormResult {
  const slug = getFormString(formData, "slug");
  const title = getFormString(formData, "title").replace(/\s+/g, " ");
  const date = getFormString(formData, "date");
  const summary = getFormString(formData, "summary");
  const contentValue = formData.get("content");
  const content = typeof contentValue === "string" ? contentValue : "";
  const originalSlugValue = getFormString(formData, "originalSlug");

  if (!SLUG_PATTERN.test(slug) || slug.length > 80) {
    return { error: "Use a lowercase URL slug with letters, numbers, and hyphens." };
  }
  if (!title || title.length > MAX_TITLE_LENGTH) {
    return { error: `Keep the title between 1 and ${MAX_TITLE_LENGTH} characters.` };
  }
  if (!isDate(date)) return { error: "Enter a valid publication date." };
  if (!summary || summary.length > MAX_SUMMARY_LENGTH) {
    return { error: `Keep the summary between 1 and ${MAX_SUMMARY_LENGTH} characters.` };
  }
  if (!content.trim() || content.length > MAX_CONTENT_LENGTH) {
    return { error: `Write a post body under ${MAX_CONTENT_LENGTH.toLocaleString()} characters.` };
  }
  if (
    originalSlugValue &&
    (originalSlugValue.length > 80 || !SLUG_PATTERN.test(originalSlugValue))
  ) {
    return { error: "The original post URL is invalid. Reload the page and try again." };
  }

  return {
    post: { slug, title, date, summary, content },
    originalSlug: originalSlugValue || null,
  };
}
