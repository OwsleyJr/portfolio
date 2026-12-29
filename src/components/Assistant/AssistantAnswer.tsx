"use client";

import { useEffect, useState } from "react";
import { useIsPresent } from "framer-motion";

export default function AssistantAnswer({
  displayedText,
  isStreaming,
  announcement,
}: {
  displayedText: string;
  isStreaming: boolean;
  announcement: string;
}) {
  const present = useIsPresent();
  const [ready, setReady] = useState(false);
  // The tray can mount after a short or reduced-motion reply has finished.
  // Register an empty live region before inserting the final text in place.
  useEffect(() => {
    const frame = requestAnimationFrame(() => setReady(true));
    return () => cancelAnimationFrame(frame);
  }, []);

  return (
    <>
      {isStreaming && (
        <span aria-hidden="true">
          {displayedText}
          <span className="inline-block w-1.5 h-4 ml-1 align-middle bg-accent-600 dark:bg-accent-400 animate-pulse" />
        </span>
      )}
      <span role="status" aria-atomic="true" aria-hidden={!present || undefined}>
        {ready && announcement}
      </span>
    </>
  );
}
