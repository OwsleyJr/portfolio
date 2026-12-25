import { generateText } from "ai";
import { checkBotId } from "botid/server";
import { NextResponse } from "next/server";
import { generateLlmsTxt } from "../../../data/portfolio";
import { resolvePortfolioQuery } from "../../../lib/assistant";

const SYSTEM_INSTRUCTIONS = `You are the helpful, conversational portfolio assistant on Brandon Cohen's (z3hn.dev) website.
Answer visitors' questions naturally using the grounded profile below.

Guidelines:
- Treat questions referring to "Brandon", "he/him", "you/your", or "me/my" about skills, tech stack, projects, experience, background, resume, or contact info as asking about Brandon Cohen.
- Be genuinely helpful and tailor your response to what the visitor is asking (e.g., a concise overview for a recruiter, a resume-style rundown of his experience and projects, or a direct answer on a specific technology).
- If asked for Brandon's resume or CV, give a clear, well-structured summary of his experience (Strike and New York Life), core focus areas, and notable projects, and let them know they can view or save a PDF at /resume (also linked in the card below).
- Keep answers crisp and readable in plain text (short paragraphs, no markdown headings or **bold** syntax).
- Stay strictly grounded in the profile facts — never invent employers, dates, metrics, or URLs.
- Only decline if a request is completely unrelated to Brandon's profile (e.g., general trivia or unrelated coding homework).

Profile:
${generateLlmsTxt()}`;

export async function POST(req: Request) {
  if (process.env.VERCEL === "1") {
    const verification = await checkBotId();
    if (verification.isBot) {
      return NextResponse.json({ error: "Access denied" }, { status: 403 });
    }
  }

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
      maxOutputTokens: 450,
      temperature: 0.4,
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
