import { generateText } from "ai";
import { NextResponse } from "next/server";
import { generateLlmsTxt } from "../../../data/portfolio";
import { resolvePortfolioQuery } from "../../../lib/assistant";

const SYSTEM_INSTRUCTIONS = `You are the concise portfolio assistant on Brandon Cohen's (z3hn.dev) website.
Answer the visitor's question using ONLY the grounded profile below.
Rules:
- Treat questions referring to "Brandon", "he/him", "you/your", or "me/my" about skills, tech stack, projects, experience, background, or contact info as asking about Brandon Cohen.
- Keep replies crisp and direct (2 to 4 sentences max, plain text, no markdown headers or bullet lists).
- Never invent experience, dates, metrics, or URLs that are not in the profile.
- Never mention or link to /resume.
- Only decline if the question is genuinely unrelated to Brandon's profile (e.g., general trivia, coding homework, or external topics).

Profile:
${generateLlmsTxt()}`;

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
    query = body.query.trim().slice(0, 500);
  } catch {
    return NextResponse.json(
      { error: "Invalid JSON payload." },
      { status: 400 }
    );
  }

  const localReply = resolvePortfolioQuery(query);
  const model = process.env.AI_GATEWAY_MODEL?.trim();

  if (!model || !query) {
    return NextResponse.json(localReply);
  }

  try {
    const { text } = await generateText({
      model,
      instructions: SYSTEM_INSTRUCTIONS,
      prompt: query,
      maxOutputTokens: 220,
      temperature: 0.3,
      timeout: 8000,
    });

    const trimmed = text.trim();
    if (!trimmed) {
      return NextResponse.json(localReply);
    }

    return NextResponse.json({
      ...localReply,
      toolLabel: model,
      text: trimmed,
      source: "gateway" as const,
    });
  } catch (err) {
    const message = err instanceof Error ? err.message : "Unknown gateway error";
    console.warn(`[api/ask] AI Gateway fallback to local engine: ${message}`);
    return NextResponse.json(localReply);
  }
}
