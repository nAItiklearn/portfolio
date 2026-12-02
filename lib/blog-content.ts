import initialPosts from "@/content/blogs.json";

export type BlogPost = {
  slug: string;
  title: string;
  date: string;
  summary: string;
  content: string;
};

const posts: BlogPost[] = initialPosts;

export function isBlogPost(value: unknown): value is BlogPost {
  if (!value || typeof value !== "object") return false;

  const post = value as Record<string, unknown>;
  return (
    typeof post.slug === "string" &&
    typeof post.title === "string" &&
    typeof post.date === "string" &&
    typeof post.summary === "string" &&
    typeof post.content === "string"
  );
}

export function getBlogPosts(): BlogPost[] {
  return [...posts].sort((first, second) => second.date.localeCompare(first.date));
}

export function getBlogPost(slug: string): BlogPost | undefined {
  return posts.find((post) => post.slug === slug);
}
