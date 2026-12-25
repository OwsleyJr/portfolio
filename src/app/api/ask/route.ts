import { NextResponse } from "next/server";
import { resolvePortfolioQuery } from "../../../lib/assistant";

export async function POST(req: Request) {
  let query = "";

  try {
    const body = (await req.json()) as { query?: unknown };
    if (typeof body?.query !== "string") {
      return NextResponse.json(
        { error: "Expected a JSON body with a string 'query' field." },
        { status: 400 }
      );
    }
    query = body.query.slice(0, 500);
  } catch {
    return NextResponse.json(
      { error: "Invalid JSON payload." },
      { status: 400 }
    );
  }

  // Single-switch seam for enabling live Vercel AI Gateway later:
  // When AI_GATEWAY_MODEL is configured (e.g. "google/gemini-2.5-flash-lite")
  // and Vercel OIDC / AI_GATEWAY_API_KEY is active, swap in `ai`'s `streamText`
  // or `generateText` grounded in `generateLlmsTxt()` here.
  const reply = resolvePortfolioQuery(query);
  return NextResponse.json(reply);
}
