import { NextRequest, NextResponse } from "next/server";
import {
  ADMIN_SESSION_COOKIE,
  ADMIN_SESSION_MAX_AGE_SECONDS,
  createAdminSessionToken,
  getAdminAuthConfig,
  verifyAdminCredentials,
} from "@/lib/adminAuth";

const LOGIN_WINDOW_MS = 10 * 60 * 1000;
const MAX_ATTEMPTS = 10;
const failedAttempts = new Map<string, number[]>();

function isLoginRateLimited(ip: string): boolean {
  const now = Date.now();
  const timestamps = (failedAttempts.get(ip) ?? []).filter(
    (t) => now - t < LOGIN_WINDOW_MS
  );
  if (timestamps.length >= MAX_ATTEMPTS) {
    failedAttempts.set(ip, timestamps);
    return true;
  }
  return false;
}

function recordFailedAttempt(ip: string): void {
  const now = Date.now();
  const timestamps = (failedAttempts.get(ip) ?? []).filter(
    (t) => now - t < LOGIN_WINDOW_MS
  );
  timestamps.push(now);
  failedAttempts.set(ip, timestamps);
}

function isHttpsRequest(request: NextRequest): boolean {
  const forwardedProto = request.headers.get("x-forwarded-proto");
  if (forwardedProto) {
    return forwardedProto.split(",")[0].trim() === "https";
  }
  return request.nextUrl.protocol === "https:";
}

export async function POST(request: NextRequest) {
  const headers = {
    "Cache-Control": "no-store",
    "X-Robots-Tag": "noindex, nofollow",
  };

  const ip =
    request.headers.get("x-forwarded-for")?.split(",")[0]?.trim() ||
    request.headers.get("x-real-ip") ||
    "unknown";

  if (isLoginRateLimited(ip)) {
    return NextResponse.json(
      {
        ok: false,
        message: "Too many failed sign-in attempts. Please wait 10 minutes and try again.",
      },
      { status: 429, headers }
    );
  }

  const config = getAdminAuthConfig();
  if (!config.configured) {
    return NextResponse.json(
      {
        ok: false,
        notConfigured: true,
        message:
          "Admin access is not configured yet. Set ADMIN_PASSWORD in .env.local or hosting environment variables.",
      },
      { status: 503, headers }
    );
  }

  let body: { username?: unknown; password?: unknown };
  try {
    body = (await request.json()) as { username?: unknown; password?: unknown };
  } catch {
    return NextResponse.json(
      { ok: false, message: "Invalid request payload." },
      { status: 400, headers }
    );
  }

  const username = typeof body.username === "string" ? body.username : "";
  const password = typeof body.password === "string" ? body.password : "";

  if (!username.trim() || !password) {
    return NextResponse.json(
      { ok: false, message: "Please enter both admin username and password." },
      { status: 400, headers }
    );
  }

  if (!verifyAdminCredentials(username, password)) {
    recordFailedAttempt(ip);
    return NextResponse.json(
      { ok: false, message: "Invalid admin username or password." },
      { status: 401, headers }
    );
  }

  failedAttempts.delete(ip);
  const token = createAdminSessionToken(config.username);
  if (!token) {
    return NextResponse.json(
      { ok: false, message: "Unable to create admin session." },
      { status: 500, headers }
    );
  }

  const response = NextResponse.json(
    { ok: true, username: config.username },
    { status: 200, headers }
  );

  response.cookies.set(ADMIN_SESSION_COOKIE, token, {
    httpOnly: true,
    sameSite: "lax",
    secure: isHttpsRequest(request),
    path: "/",
    maxAge: ADMIN_SESSION_MAX_AGE_SECONDS,
  });

  return response;
}
