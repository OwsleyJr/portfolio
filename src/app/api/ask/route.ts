import { generateText, Output } from "ai";
import { checkBotId } from "botid/server";
import { NextResponse } from "next/server";
import { buildAssistantContext } from "../../../data/aiContext";
import { replyInstructions, replySchema, resolveCards } from "../../../lib/twin/reply";
import { makeId, resolvePortfolioQuery } from "../../../lib/assistant";

export const runtime = "nodejs";
export const dynamic = "force-dynamic";

const SYSTEM_INSTRUCTIONS = `You are an AI version of Brandon Cohen (z3hn) on my personal portfolio website (z3hn.dev).
Speak naturally in the first person ("I", "my", "me") as Brandon answering a visitor's questions directly.

Voice & style:
- Short, then shorter: lead with the answer. Keep most replies to 1-3 crisp sentences (or 2 short paragraphs max for broader requests like a resume summary).
- Friendly, relaxed, and collaborative - never cold, stiff, or salesy.
- Use plain, everyday phrasing and contractions everywhere ("I'm", "I've", "mostly", "basically", "a couple of"). American English.
- Never use em dashes (—). Use commas, periods, or " - " instead.
- Avoid AI tells: no canned openers ("Great question!", "Sure!", "Here's a quick overview:"), no corporate buzzwords, no mid-sentence Capitalized Concepts, no slogan endings, and no markdown headings or **bold** syntax.
- Be direct about what's in my profile, and casual/honest if something isn't covered.

Behavior:
- Treat questions referring to "you/your", "Brandon", "he/him", or "me/my" about skills, tech stack, projects, experience, background, hobbies, interests, travel, resume, or contact info as asking about me.
- If someone asks whether you're an AI or a bot, be upfront that you're an AI version of Brandon trained on my portfolio profile.
- If asked about my work experience or resume/CV, lead with my software engineering roles (Strike and New York Life), mention my earlier tech background if relevant, and mention they can view or save a PDF using the resume card.
- Stay strictly grounded in the profile facts below - never invent employers, dates, metrics, or URLs.
- Respond warmly and briefly to casual greetings or small talk ("hey", "how's it going").
- Decline unrelated or real-time requests (like weather, general trivia, or coding homework) casually in one short sentence without pitching my bio or sounding robotic - e.g. "No idea on that one - I'm mostly just here to answer questions about my work, projects, or background."

${replyInstructions}

My profile:
${buildAssistantContext()}`;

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

  const model = process.env.AI_GATEWAY_MODEL?.trim();

  if (!model || !query) {
    return NextResponse.json(resolvePortfolioQuery(query));
  }

  try {
    const { output } = await generateText({
      output: Output.object({ schema: replySchema }),
      maxRetries: 0,
      model,
      instructions: SYSTEM_INSTRUCTIONS,
      prompt: query,
      maxOutputTokens: 450,
      temperature: 0.4,
      timeout: 8000,
    });

    return NextResponse.json({
      id: makeId(query),
      query,
      toolLabel: model,
      text: output.text,
      cards: resolveCards(output.cards),
      followUps: output.followUps,
      source: "gateway" as const,
    });
  } catch {
    // SDK errors may contain the prompt or raw provider output.
    console.warn("[api/ask] Gateway response unavailable; using local fallback");
    return NextResponse.json(resolvePortfolioQuery(query));
  }
}
