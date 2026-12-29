import { APICallError, JSONParseError, NoObjectGeneratedError, TypeValidationError } from "ai";
import { z } from "zod";

export function failureReason(error: unknown) {
  if (NoObjectGeneratedError.isInstance(error)) {
    if (error.finishReason === "length") return "truncated";
    if (error.finishReason === "content-filter") return "filtered";
    if (JSONParseError.isInstance(error.cause)) return "invalid_json";
    if (TypeValidationError.isInstance(error.cause)) return "invalid_schema";
    return "invalid_output";
  }
  if (error instanceof z.ZodError) return "invalid_schema";
  if (error instanceof SyntaxError) return "invalid_json";
  if (error instanceof Error && error.name === "TimeoutError") return "timeout";
  if (APICallError.isInstance(error) || error instanceof Error) {
    const status = 'statusCode' in error ? error.statusCode : undefined;
    if (status === 429) return "rate_limited";
    if (status === 401 || status === 403) return "gateway_auth";
    if (status === 402) return "gateway_budget";
    if (typeof status === 'number' && status >= 500) return "provider_error";
  }
  return "gateway_error";
}
