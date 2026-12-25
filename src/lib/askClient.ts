import { AssistantReply, resolvePortfolioQuery } from "./assistant";

export async function askPortfolio(prompt: string): Promise<AssistantReply> {
  if (process.env.NEXT_PUBLIC_USE_API_ASK === "true") {
    try {
      const res = await fetch("/api/ask", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ query: prompt }),
      });
      if (res.ok) {
        return (await res.json()) as AssistantReply;
      }
    } catch {
      // Fall back to local engine if the network call fails
    }
  }
  return resolvePortfolioQuery(prompt);
}
