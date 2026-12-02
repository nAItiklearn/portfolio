import "server-only";

import { createCipheriv, createDecipheriv, createHash, randomBytes } from "node:crypto";
import { cookies } from "next/headers";

const SESSION_COOKIE = "blog-admin";
const SESSION_MAX_AGE = 60 * 60 * 24 * 7;
const IV_LENGTH = 12;
const AUTH_TAG_LENGTH = 16;

type SessionPayload = {
  token: string;
  expiresAt: number;
};

function getEncryptionKey(): Buffer | null {
  const secret = process.env.BLOG_SESSION_SECRET;
  if (!secret || secret.length < 32) return null;

  return createHash("sha256").update(secret).digest();
}

export function isBlogAdminConfigured(): boolean {
  return getEncryptionKey() !== null;
}

export async function setBlogAdminSession(token: string): Promise<void> {
  const key = getEncryptionKey();
  if (!key) throw new Error("BLOG_SESSION_SECRET must be set to at least 32 characters.");

  const iv = randomBytes(IV_LENGTH);
  const cipher = createCipheriv("aes-256-gcm", key, iv);
  const payload: SessionPayload = {
    token,
    expiresAt: Math.floor(Date.now() / 1000) + SESSION_MAX_AGE,
  };
  const encrypted = Buffer.concat([
    cipher.update(JSON.stringify(payload), "utf8"),
    cipher.final(),
  ]);
  const value = Buffer.concat([iv, cipher.getAuthTag(), encrypted]).toString("base64url");
  const cookieStore = await cookies();

  cookieStore.set(SESSION_COOKIE, value, {
    httpOnly: true,
    secure: process.env.NODE_ENV === "production",
    sameSite: "strict",
    path: "/admin",
    maxAge: SESSION_MAX_AGE,
  });
}

export async function getBlogAdminToken(): Promise<string | null> {
  const key = getEncryptionKey();
  if (!key) return null;

  const value = (await cookies()).get(SESSION_COOKIE)?.value;
  if (!value) return null;

  try {
    const bytes = Buffer.from(value, "base64url");
    if (bytes.length <= IV_LENGTH + AUTH_TAG_LENGTH) return null;

    const iv = bytes.subarray(0, IV_LENGTH);
    const authTag = bytes.subarray(IV_LENGTH, IV_LENGTH + AUTH_TAG_LENGTH);
    const encrypted = bytes.subarray(IV_LENGTH + AUTH_TAG_LENGTH);
    const decipher = createDecipheriv("aes-256-gcm", key, iv);
    decipher.setAuthTag(authTag);

    const plaintext = Buffer.concat([decipher.update(encrypted), decipher.final()]).toString("utf8");
    const payload: unknown = JSON.parse(plaintext);
    if (!payload || typeof payload !== "object") return null;

    const session = payload as Partial<SessionPayload>;
    if (
      typeof session.token !== "string" ||
      session.token.length < 30 ||
      session.token.length > 500 ||
      typeof session.expiresAt !== "number" ||
      session.expiresAt <= Math.floor(Date.now() / 1000)
    ) {
      return null;
    }

    return session.token;
  } catch {
    return null;
  }
}

export async function clearBlogAdminSession(): Promise<void> {
  (await cookies()).set(SESSION_COOKIE, "", {
    httpOnly: true,
    secure: process.env.NODE_ENV === "production",
    sameSite: "strict",
    path: "/admin",
    maxAge: 0,
  });
}
