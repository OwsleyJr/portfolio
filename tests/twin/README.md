# Twin loader (Next.js 15, Node 22, webpack)

Use `yarn install --frozen-lockfile`, `yarn test:twin`, `yarn build`, `yarn lint` and `yarn start`. The default mode needs no private checkout or credential. Use the package build script, not a custom Next build command. Development stays public. There are no generated source files or additional dependencies.

## Private build contract

Only a trusted production build should receive `TWIN_MODE=required` and `TWIN_TOKEN` in the environment of the build wrapper. Use a temporary credential with read-only Contents permission for the one source repository. Do not put it in .env files, Next config, NEXT_PUBLIC variables, preview builds, runtime settings or logs. The wrapper removes it before launching Next. Hosting configuration must separately prevent the provider from supplying it to runtime functions or install scripts. Do not configure `TWIN_COMPILER_INPUT`: it is an internal transient child process value. Preview guards are not a security boundary for untrusted build code.

The reviewed SHA and SHA-256 digest of the ordered JSON array of exact files are pinned in scripts/prepare-twin.mjs. The hash of the assembled UTF-8 body in next.config.js independently checks the compiler input. Revise these together only after private content and offline validation review. `review:` and classification are covered by the full file digest. Only the fixed set of documents is fetched. Private mode replaces the original short context and PORTFOLIO_AI_CONTEXT with the reviewed material after the public profile. The current API instructions, model settings and local resolver remain separate. No model access is required to build.

A required build fails on an invalid source, a missing full body in the Node ask route, or detected private text spans outside it in static, server and public outputs. If Next changes how it chunks or escapes this module, investigate the output before updating the check. Discard the entire output on failure. Treat .next and build logs as private. Serve only through Next. Artifact checks do not detect arbitrary encodings or guarantee runtime privacy. Only content approved for visitor conversations belongs in the model input.

## Regression checks

Unit tests use synthetic input. For a private integration test, use a reviewed snapshot through an isolated transport fixture or a trusted build-only credential. Confirm the ask route contains the profile, public pages and /llms.txt do not, and no build credential is present. Block outbound generation while inspecting the gateway request locally. Rebuild in public mode in the same workspace and repeat. Never store snapshots or captures in this repo.
