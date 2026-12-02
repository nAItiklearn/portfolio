import "server-only";

import type { BlogPost } from "@/lib/blog-content";
import { isBlogPost } from "@/lib/blog-content";

const GITHUB_API = "https://api.github.com";
const REPOSITORY_OWNER = "nAItiklearn";
const REPOSITORY_NAME = "portfolio";
const BLOGS_PATH = "content/blogs.json";
const MAX_FILE_SIZE = 1_000_000;

type BlogFile = {
  posts: BlogPost[];
  sha: string | null;
};

function headers(token: string): HeadersInit {
  return {
    Accept: "application/vnd.github+json",
    Authorization: `Bearer ${token}`,
    "X-GitHub-Api-Version": "2022-11-28",
  };
}

async function githubRequest(
  token: string,
  path: string,
  init?: RequestInit,
): Promise<Response> {
  return fetch(`${GITHUB_API}${path}`, {
    ...init,
    headers: { ...headers(token), ...init?.headers },
    cache: "no-store",
    signal: AbortSignal.timeout(10_000),
  });
}

export async function verifyBlogAdminToken(
  token: string,
): Promise<{ ok: boolean; message?: string }> {
  const userResponse = await githubRequest(token, "/user");
  if (!userResponse.ok) {
    return { ok: false, message: "GitHub did not accept that token." };
  }

  const user: unknown = await userResponse.json();
  if (
    !user ||
    typeof user !== "object" ||
    !("login" in user) ||
    typeof user.login !== "string" ||
    user.login.toLowerCase() !== REPOSITORY_OWNER.toLowerCase()
  ) {
    return { ok: false, message: "Sign in with the GitHub account that owns this portfolio." };
  }

  const repositoryResponse = await githubRequest(
    token,
    `/repos/${REPOSITORY_OWNER}/${REPOSITORY_NAME}`,
  );
  if (!repositoryResponse.ok) {
    return {
      ok: false,
      message: "This token needs access to the portfolio repository.",
    };
  }

  const repository: unknown = await repositoryResponse.json();
  const permissions =
    repository && typeof repository === "object" && "permissions" in repository
      ? repository.permissions
      : null;
  const canWrite =
    permissions &&
    typeof permissions === "object" &&
    "push" in permissions &&
    permissions.push === true;

  return canWrite
    ? { ok: true }
    : {
        ok: false,
        message: "Give the token Contents read and write access to the portfolio repository.",
      };
}

async function readBlogFile(token: string): Promise<BlogFile> {
  const response = await githubRequest(
    token,
    `/repos/${REPOSITORY_OWNER}/${REPOSITORY_NAME}/contents/${BLOGS_PATH}?ref=main`,
  );
  if (response.status === 404) return { posts: [], sha: null };
  if (!response.ok) throw new Error("Could not read the blog file from GitHub.");

  const file: unknown = await response.json();
  if (
    !file ||
    typeof file !== "object" ||
    !("content" in file) ||
    typeof file.content !== "string" ||
    !("sha" in file) ||
    typeof file.sha !== "string"
  ) {
    throw new Error("GitHub returned an invalid blog file.");
  }

  const json = Buffer.from(file.content.replace(/\s/g, ""), "base64").toString("utf8");
  if (Buffer.byteLength(json, "utf8") > MAX_FILE_SIZE) {
    throw new Error("The blog file is larger than the supported limit.");
  }

  let decoded: unknown;
  try {
    decoded = JSON.parse(json);
  } catch {
    throw new Error("The blog file contains invalid JSON.");
  }
  if (!Array.isArray(decoded) || !decoded.every(isBlogPost)) {
    throw new Error("The blog file contains invalid post data.");
  }

  return { posts: decoded, sha: file.sha };
}

async function writeBlogFile(
  token: string,
  posts: BlogPost[],
  sha: string | null,
  message: string,
): Promise<void> {
  const content = JSON.stringify(posts, null, 2);
  if (Buffer.byteLength(content, "utf8") > MAX_FILE_SIZE) {
    throw new Error("The blog file has reached its size limit.");
  }

  const response = await githubRequest(
    token,
    `/repos/${REPOSITORY_OWNER}/${REPOSITORY_NAME}/contents/${BLOGS_PATH}`,
    {
      method: "PUT",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        message,
        content: Buffer.from(content, "utf8").toString("base64"),
        branch: "main",
        ...(sha ? { sha } : {}),
      }),
    },
  );

  if (response.status === 409 || response.status === 422) {
    throw new Error("The blog changed at the same time. Reload the page and try again.");
  }
  if (response.status === 401 || response.status === 403) {
    throw new Error("GitHub denied this change. Check the token's repository permissions.");
  }
  if (!response.ok) throw new Error("GitHub could not save the blog changes.");
}

export async function getAdminBlogPosts(token: string): Promise<BlogPost[]> {
  const { posts } = await readBlogFile(token);
  return [...posts].sort((first, second) => second.date.localeCompare(first.date));
}

export async function saveAdminBlogPost(
  token: string,
  post: BlogPost,
  originalSlug: string | null,
): Promise<void> {
  const { posts, sha } = await readBlogFile(token);
  const existing = originalSlug ? posts.find((item) => item.slug === originalSlug) : undefined;

  if (originalSlug && !existing) {
    throw new Error("That post no longer exists. Reload the page and try again.");
  }
  if (posts.some((item) => item.slug === post.slug && item.slug !== originalSlug)) {
    throw new Error("A post with that URL slug already exists.");
  }

  const updatedPosts = [
    post,
    ...posts.filter((item) => item.slug !== originalSlug),
  ].sort((first, second) => second.date.localeCompare(first.date));

  await writeBlogFile(
    token,
    updatedPosts,
    sha,
    `${existing ? "Update" : "Add"} blog post: ${post.title.replace(/\s+/g, " ").trim()}`,
  );
}

export async function deleteAdminBlogPost(token: string, slug: string): Promise<void> {
  const { posts, sha } = await readBlogFile(token);
  const remainingPosts = posts.filter((post) => post.slug !== slug);
  if (remainingPosts.length === posts.length) {
    throw new Error("That post no longer exists. Reload the page and try again.");
  }

  await writeBlogFile(token, remainingPosts, sha, `Delete blog post: ${slug}`);
}
