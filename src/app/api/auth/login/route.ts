import { NextResponse } from "next/server";
import type { NextRequest } from "next/server";
import { createMockToken, DEMO_ACCOUNTS, SESSION_COOKIE } from "@/lib/auth";
import { rateLimit } from "@/lib/rate-limit";

export async function POST(request: NextRequest) {
  // Anti-spam / brute-force protection
  const ip = request.headers.get("x-forwarded-for") ?? "anonymous";
  const limit = rateLimit(`login:${ip}`, 8, 60_000);
  if (!limit.success) {
    return NextResponse.json(
      { error: "Too many attempts. Please try again later." },
      { status: 429 },
    );
  }

  let body: { email?: string; password?: string };
  try {
    body = await request.json();
  } catch {
    return NextResponse.json({ error: "Invalid request body" }, { status: 400 });
  }

  const email = (body.email ?? "").toLowerCase().trim();
  const account = DEMO_ACCOUNTS[email];

  if (!account || account.password !== body.password) {
    return NextResponse.json({ error: "Invalid email or password" }, { status: 401 });
  }

  const token = createMockToken({ sub: email, name: account.name, role: account.role });

  const response = NextResponse.json({
    success: true,
    name: account.name,
    role: account.role,
  });

  response.cookies.set(SESSION_COOKIE, token, {
    httpOnly: true,
    sameSite: "lax",
    secure: process.env.NODE_ENV === "production",
    path: "/",
    maxAge: 60 * 60 * 24,
  });

  return response;
}
