import { AssistantReply, directHandoff, normalizeTopic, resolvePortfolioQuery } from "./assistant";

export async function askPortfolio(
  prompt: string,
  reply?: AssistantReply | null,
  signal?: AbortSignal,
): Promise<AssistantReply> {
  signal?.throwIfAborted();
  const trace = process.env.NEXT_PUBLIC_ASK_TRACE === "1";
  function local(reason: string) {
    signal?.throwIfAborted();
    const result = resolvePortfolioQuery(prompt, reply);
    if (trace) {
      console.warn("[ask] local", reason);
      result.diagnostic = { reason };
    }
    return result;
  }
  // Navigation must still work when a fetch wrapper never settles.
  const resume = /^(?:(?:show me|can i see|download|open|view) )?(?:your )?(?:resume|cv)[?.!]*$/;
  if (directHandoff(prompt) || resume.test(normalizeTopic(prompt.trim()))) {
    const result = resolvePortfolioQuery(prompt, reply);
    if (trace) result.diagnostic = { reason: "intentional_local", attempts: 0 };
    return result;
  }
  if (process.env.NEXT_PUBLIC_USE_API_ASK === "true") {
    try {
      const previous = reply ? {
        query: reply.query.slice(0, 500),
        text: reply.text.slice(0, 1200),
      } : undefined;
      const res = await fetch("/api/ask", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        signal,
        body: JSON.stringify({ query: prompt, previous }),
      });
      if (!res.ok) return local(`http_${res.status}`);
      const result: AssistantReply | null = await res.json().catch(() => null);
      signal?.throwIfAborted();
      if (!result || typeof result.text !== "string" || !result.text.trim() ||
          typeof result.id !== "string" || typeof result.query !== "string" ||
          typeof result.toolLabel !== "string" || !["local", "gateway"].includes(result.source) ||
          !Array.isArray(result.cards) || !Array.isArray(result.followUps)) return local("invalid_response");
      if (!trace) delete result.diagnostic;
      return result;
    } catch {
      return local("network_error");
    }
  }
  return local("api_disabled");
}
