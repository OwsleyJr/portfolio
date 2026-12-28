import { useCallback, useEffect, useRef, useState } from "react";
import type { AssistantReply } from "../../lib/assistant";
import { askPortfolio } from "../../lib/askClient";

// The visible answer is the entire history. Each surface owns its own exchange.
export function useConversation() {
  const [reply, setReply] = useState<AssistantReply | null>(null);
  const [pendingQuery, setPendingQuery] = useState("");
  const active = useRef<AbortController | null>(null);

  const cancel = useCallback(() => {
    active.current?.abort();
    active.current = null;
  }, []);
  useEffect(() => cancel, [cancel]);

  const clear = useCallback(() => {
    cancel();
    setReply(null);
    setPendingQuery("");
  }, [cancel]);

  async function ask(query: string) {
    if (active.current) return;
    const request = new AbortController();
    active.current = request;
    setPendingQuery(query);
    try {
      const result = await askPortfolio(query, reply, request.signal);
      if (!request.signal.aborted) setReply(result);
    } catch (error) {
      if (!request.signal.aborted) throw error;
    } finally {
      if (active.current === request) {
        active.current = null;
        setPendingQuery("");
      }
    }
  }

  return { reply, pendingQuery, isLoading: Boolean(pendingQuery), ask, clear };
}
