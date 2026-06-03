// ============================================================
// MCG Global — Auth Simulation (JWT-style) Skeleton
// ============================================================
// NOTE: This is a lightweight simulation suitable for an MVP.
// In production, replace with a real auth provider (NextAuth,
// Clerk, Supabase Auth) and signed JWTs verified server-side.

import type { UserRole } from "./types";

export interface SessionPayload {
  sub: string;
  name: string;
  role: UserRole;
  iat: number;
  exp: number;
}

const SECRET = process.env.AUTH_SECRET ?? "mcg-global-dev-secret-change-me";
const SESSION_COOKIE = "mcg_session";

/** Base64url encode helper (Edge/Node safe). */
function b64url(input: string) {
  return Buffer.from(input)
    .toString("base64")
    .replace(/\+/g, "-")
    .replace(/\//g, "_")
    .replace(/=+$/, "");
}

/**
 * Create a *mock* signed token. This is NOT cryptographically
 * secure — it merely emulates the shape of a JWT for the MVP.
 */
export function createMockToken(payload: Omit<SessionPayload, "iat" | "exp">) {
  const now = Math.floor(Date.now() / 1000);
  const body: SessionPayload = { ...payload, iat: now, exp: now + 60 * 60 * 24 };
  const header = b64url(JSON.stringify({ alg: "HS256", typ: "JWT" }));
  const data = b64url(JSON.stringify(body));
  const signature = b64url(`${SECRET}.${data}`);
  return `${header}.${data}.${signature}`;
}

/** Decode (without verifying) a mock token. */
export function decodeMockToken(token: string): SessionPayload | null {
  try {
    const [, data] = token.split(".");
    const json = Buffer.from(
      data.replace(/-/g, "+").replace(/_/g, "/"),
      "base64",
    ).toString();
    const payload = JSON.parse(json) as SessionPayload;
    if (payload.exp * 1000 < Date.now()) return null;
    return payload;
  } catch {
    return null;
  }
}

export { SESSION_COOKIE };

/**
 * Demo credentials used by the simulated login form.
 * Replace with database-backed verification in production.
 */
export const DEMO_ACCOUNTS: Record<
  string,
  { password: string; name: string; role: UserRole }
> = {
  "importer@mcg.global": { password: "demo123", name: "Tunde Bakare", role: "importer" },
  "admin@mcg.global": { password: "admin123", name: "Platform Admin", role: "admin" },
};
