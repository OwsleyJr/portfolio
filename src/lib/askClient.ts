import { AssistantReply, resolvePortfolioQuery } from "./assistant";

export async function askPortfolio(
  prompt: string,
  reply?: AssistantReply | null,
  signal?: AbortSignal,
): Promise<AssistantReply> {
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
      if (res.ok) {
        return (await res.json()) as AssistantReply;
      }
    } catch {
      signal?.throwIfAborted();
      // Fall back to local engine if the network call fails
    }
  }
  return resolvePortfolioQuery(prompt, reply);
}
