import { NextResponse } from "next/server";
import type { NextRequest } from "next/server";
import { rateLimit, looksLikeSpam } from "@/lib/rate-limit";
import { productRequests } from "@/lib/mock-data";

/**
 * GET — returns all product requests (would be DB-backed + role
 * scoped in production). Used by Admin + Suppliers views.
 */
export async function GET() {
  return NextResponse.json({ requests: productRequests });
}

/**
 * POST — submit a new product request. Includes anti-spam +
 * rate limiting skeletons. In production this would persist to
 * the database (Prisma/PostgreSQL) and dispatch notifications.
 */
export async function POST(request: NextRequest) {
  const ip = request.headers.get("x-forwarded-for") ?? "anonymous";
  const limit = rateLimit(`requests:${ip}`, 5, 60_000);
  if (!limit.success) {
    return NextResponse.json(
      { error: "Rate limit exceeded. Please slow down." },
      { status: 429 },
    );
  }

  let body: Record<string, string>;
  try {
    body = await request.json();
  } catch {
    return NextResponse.json({ error: "Invalid request body" }, { status: 400 });
  }

  if (!body.productName || !body.quantity) {
    return NextResponse.json(
      { error: "productName and quantity are required" },
      { status: 422 },
    );
  }

  if (looksLikeSpam({ name: body.productName, message: body.description })) {
    return NextResponse.json(
      { error: "Request flagged as spam and rejected." },
      { status: 422 },
    );
  }

  const created = {
    id: `req-${Date.now()}`,
    productName: body.productName,
    category: body.category ?? "General Products",
    quantity: body.quantity,
    budget: Number((body.budget ?? "0").toString().replace(/[^0-9.]/g, "")) || 0,
    description: body.description ?? "",
    importerName: "You",
    createdAt: new Date().toISOString().slice(0, 10),
    currentStage: "request_received" as const,
  };

  // NOTE: routed to Admin dashboard + matching suppliers in production.
  return NextResponse.json({ success: true, request: created }, { status: 201 });
}
