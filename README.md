## My portfolio

Hi, this is my portfolio where you can learn more about what I do!

Built in NextJS. Hosted with Vercel.

## Assistant model selection

Leave `AI_GATEWAY_MODEL` unset for local replies only. `default` and the legacy `google/gemini-2.5-flash-lite` setting both select `google/gemini-2.5-flash` with thinking disabled. Lite is no longer selectable. Use the explicit Flash ID for new configurations. Flash pricing and latency can differ from Lite. Other explicit model IDs pass through outside production only.

Production defaults to local answers, even with a model configured. To allow Flash, first create a dedicated Vercel AI Gateway key with an enforced spending limit. Verify the limit and its reset period in the dashboard before setting production-only `ASK_PRODUCTION_GATEWAY_KEY` and `ASK_PRODUCTION_BUDGET=enforced-v1`. The flag is an operator confirmation, not a quota check. Do not use a shared key, a spending alert, or a preview credential. Remove the confirmation and redeploy to return to local answers. A build with the private profile sends its approved context to the provider when generation is enabled. Keep the profile off previews.

### Ask diagnostics and optional correction

No diagnostics or correction requests by default. For an access-controlled Vercel **Preview** only, verify Deployment Protection on every URL and restrict to a trusted branch before setting `ASK_PROTECTED_PREVIEW=1` and rebuilding. This flag attests to external protection; it does not enable or check Vercel Authentication. Do not promote diagnostic builds or remove protection without first disabling the flag and rebuilding. Never put secrets on untrusted PR builds.

Both chat surfaces show source, reason and server attempt count when available. Browser-only failures show HTTP status, network failure, invalid reply or API disabled; these do not establish whether a model ran. Server logs contain fixed reason codes and counts, not prompts, model output, headers or exception messages. Canceled work is not a fallback.

Keep correction off until diagnostics justify it. Only on a reviewed, protected preview branch, set `ASK_VOICE_RETRY=preview-only-v1` and `ASK_HARD_CAP_CONFIRMED=yes` after verifying the external cap. This attestation does not enforce the cap. Set `ASK_RETRY_GATEWAY_KEY` to a separate server-only AI Gateway key with an enforced, approved spending limit. Leave it unset if no hard cap is available. Only Flash gets one extra generation, only after a schema-valid persona rejection, with at least 2.5 seconds left in the shared eight-second window. The second call repeats the bounded input with a fixed correction, not the rejected answer. Output limits are 450 and 240 tokens; SDK retries are off. These per-request bounds are not a team-wide dollar cap. Timeouts, auth, throttling and invalid output do not trigger correction.

### Private résumé

The public PDF is always phone-free. Retire old query-string bookmarks and rotate any previously shared URL token. Clear legacy browser history separately. Keep `RESUME_PHONE` and `RESUME_PRIVATE_TOKEN` in **production only**. Use a new high-entropy password (e.g. 32 random bytes encoded as hex); save it for `https://z3hn.dev/resume/private` in a password manager. Open that address directly, submit, then close the tab on shared devices. The downloaded file contains the phone number.

Confirm that Deployment Protection covers older deployment URLs and that no public aliases still point to prior builds: rotating a variable does not change past deployments. Remove private values from Preview and Development. Passwords must be 20–256 characters. Never enable `RESUME_LOCAL_TEST` on a hosted server.

No additional firewall rule or database is needed. Keep the existing `/api/ask` rule. Each warm server instance allows five submissions per IP in a rolling minute, including successful downloads. It keeps at most 1,024 recent clients in memory. Cold starts, eviction and parallel instances can allow additional attempts, so use a fresh, randomly generated password rather than relying on this limit. POST requires Vercel production system variables and the canonical host; previews, missing configuration or a missing client IP must not serve a private PDF. Never log request bodies or add third-party scripts to this form.

Offline regression: with Chrome, playwright-core on the module path and Poppler installed, run `NEXT_PUBLIC_USE_API_ASK=true yarn build`. Start a fresh loopback process with `RESUME_LOCAL_TEST=1 RESUME_PHONE=2025550142 RESUME_PRIVATE_TOKEN=synthetic-only-test-data yarn next start -H 127.0.0.1 -p 3131`, then `node --test tests/browser/resume.cjs tests/browser/resume-policy.cjs` in another shell. These are fake values only. The loopback limiter is process-local; restart before rerunning. Never point these tests at a deployment.
