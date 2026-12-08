import crypto from "crypto";
import { cookies } from "next/headers";

export const ADMIN_SESSION_COOKIE = "houston_admin_session";
export const ADMIN_SESSION_MAX_AGE_SECONDS = 60 * 60 * 12; // 12 hours

interface SessionPayload {
  u: string;
  exp: number;
}

export interface AdminConfigStatus {
  configured: boolean;
  username: string;
  password: string;
  sessionSecret: string;
}

export function getAdminAuthConfig(): AdminConfigStatus {
  const username = process.env.ADMIN_USERNAME?.trim() || "admin";
  const password = process.env.ADMIN_PASSWORD?.trim() || "";
  const explicitSecret = process.env.ADMIN_SESSION_SECRET?.trim() || "";
  const sessionSecret =
    explicitSecret ||
    (password
      ? crypto
          .createHash("sha256")
          .update(`houston-roofing-admin-session:${password}`)
          .digest("hex")
      : "");

  return {
    configured: Boolean(password && sessionSecret),
    username,
    password,
    sessionSecret,
  };
}

function timingSafeEqualString(a: string, b: string): boolean {
  const hashA = crypto.createHash("sha256").update(a, "utf8").digest();
  const hashB = crypto.createHash("sha256").update(b, "utf8").digest();
  return crypto.timingSafeEqual(hashA, hashB);
}

export function verifyAdminCredentials(
  submittedUsername: string,
  submittedPassword: string
): boolean {
  const config = getAdminAuthConfig();
  if (!config.configured) {
    return false;
  }

  const userMatch = timingSafeEqualString(
    submittedUsername.trim(),
    config.username
  );
  const passMatch = timingSafeEqualString(submittedPassword, config.password);
  return userMatch && passMatch;
}

export function createAdminSessionToken(username: string): string | null {
  const config = getAdminAuthConfig();
  if (!config.configured) return null;

  const payload: SessionPayload = {
    u: username,
    exp: Date.now() + ADMIN_SESSION_MAX_AGE_SECONDS * 1000,
  };
  const encodedPayload = Buffer.from(JSON.stringify(payload), "utf8").toString(
    "base64url"
  );
  const signature = crypto
    .createHmac("sha256", config.sessionSecret)
    .update(encodedPayload)
    .digest("base64url");

  return `${encodedPayload}.${signature}`;
}

export function verifyAdminSessionToken(token: string | undefined): {
  authenticated: boolean;
  username: string | null;
} {
  if (!token) {
    return { authenticated: false, username: null };
  }

  const config = getAdminAuthConfig();
  if (!config.configured) {
    return { authenticated: false, username: null };
  }

  const parts = token.split(".");
  if (parts.length !== 2) {
    return { authenticated: false, username: null };
  }

  const [encodedPayload, signature] = parts;
  if (!encodedPayload || !signature) {
    return { authenticated: false, username: null };
  }

  const expectedSignature = crypto
    .createHmac("sha256", config.sessionSecret)
    .update(encodedPayload)
    .digest("base64url");

  const sigBuf = Buffer.from(signature, "utf8");
  const expectedBuf = Buffer.from(expectedSignature, "utf8");
  if (
    sigBuf.length !== expectedBuf.length ||
    !crypto.timingSafeEqual(sigBuf, expectedBuf)
  ) {
    return { authenticated: false, username: null };
  }

  try {
    const parsed = JSON.parse(
      Buffer.from(encodedPayload, "base64url").toString("utf8")
    ) as Partial<SessionPayload>;

    if (
      typeof parsed.u !== "string" ||
      typeof parsed.exp !== "number" ||
      parsed.exp <= Date.now() ||
      !timingSafeEqualString(parsed.u, config.username)
    ) {
      return { authenticated: false, username: null };
    }

    return { authenticated: true, username: parsed.u };
  } catch {
    return { authenticated: false, username: null };
  }
}

export async function getAdminSession(): Promise<{
  authenticated: boolean;
  configured: boolean;
  username: string | null;
}> {
  const config = getAdminAuthConfig();
  if (!config.configured) {
    return { authenticated: false, configured: false, username: null };
  }

  const cookieStore = await cookies();
  const token = cookieStore.get(ADMIN_SESSION_COOKIE)?.value;
  const result = verifyAdminSessionToken(token);
  return {
    authenticated: result.authenticated,
    configured: true,
    username: result.username,
  };
}
