## My portfolio

Hi, this is my portfolio where you can learn more about what I do!

Built in NextJS. Hosted with Vercel.

## Assistant model selection

Leave `AI_GATEWAY_MODEL` unset for local replies only. `default` and the legacy `google/gemini-2.5-flash-lite` setting both select `google/gemini-2.5-flash` with thinking disabled. Lite is no longer selectable. Use the explicit Flash ID for new configurations. Flash pricing and latency can differ from Lite. Other explicit model IDs pass through unchanged.

### Ask diagnostics and optional correction

No diagnostics or correction requests by default. For an access-controlled Vercel **Preview** only, verify Deployment Protection on every URL and restrict to a trusted branch before setting `ASK_PROTECTED_PREVIEW=1` and rebuilding. This flag attests to external protection; it does not enable or check Vercel Authentication. Do not promote diagnostic builds or remove protection without first disabling the flag and rebuilding. Never put secrets on untrusted PR builds.

Both chat surfaces show source, reason and server attempt count when available. Browser-only failures show HTTP status, network failure, invalid reply or API disabled; these do not establish whether a model ran. Server logs contain fixed reason codes and counts, not prompts, model output, headers or exception messages. Canceled work is not a fallback.

Keep correction off until diagnostics justify it. Only on a reviewed, protected preview branch, set `ASK_VOICE_RETRY=preview-only-v1` and `ASK_HARD_CAP_CONFIRMED=yes` after verifying the external cap. This attestation does not enforce the cap. Set `ASK_RETRY_GATEWAY_KEY` to a separate server-only AI Gateway key with an enforced, approved spending limit. Leave it unset if no hard cap is available. Only Flash gets one extra generation, only after a schema-valid persona rejection, with at least 2.5 seconds left in the shared eight-second window. The second call repeats the bounded input with a fixed correction, not the rejected answer. Output limits are 450 and 240 tokens; SDK retries are off. These per-request bounds are not a team-wide dollar cap. Timeouts, auth, throttling and invalid output do not trigger correction.
