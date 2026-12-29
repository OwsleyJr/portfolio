"use client";

import { useEffect, useState } from "react";
import { AssistantReply } from "../../lib/assistant";

export function useStreamingReply(reply: AssistantReply | null) {
  const [displayedText, setDisplayedText] = useState("");
  const [isStreaming, setIsStreaming] = useState(false);
  const [completed, setCompleted] = useState<AssistantReply | null>(null);

  useEffect(() => {
    if (!reply) {
      setDisplayedText("");
      setIsStreaming(false);
      setCompleted(null);
      return;
    }

    const prefersReducedMotion =
      typeof window !== "undefined" &&
      window.matchMedia("(prefers-reduced-motion: reduce)").matches;

    if (prefersReducedMotion || reply.text.length === 0) {
      setDisplayedText(reply.text);
      setIsStreaming(false);
      setCompleted(reply);
      return;
    }

    const tokens = reply.text.match(/\S+\s*/g) ?? [reply.text];
    let index = 0;

    setDisplayedText("");
    setIsStreaming(true);
    setCompleted(null);

    const interval = window.setInterval(() => {
      index += 1;
      setDisplayedText(tokens.slice(0, index).join(""));

      if (index >= tokens.length) {
        window.clearInterval(interval);
        setIsStreaming(false);
        setCompleted(reply);
      }
    }, 16);

    return () => window.clearInterval(interval);
  }, [reply]);

  const showCards = reply !== null && completed === reply;
  return { displayedText, isStreaming, showCards, announcement: showCards ? reply.text : "" };
}
