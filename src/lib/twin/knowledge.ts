import "server-only";

// Replaced only in the Node server compilation of a required private build.
declare const __PORTFOLIO_PROFILE_V1__: string | undefined;
export const twinKnowledge =
  typeof __PORTFOLIO_PROFILE_V1__ === "string" ? __PORTFOLIO_PROFILE_V1__ : "";
