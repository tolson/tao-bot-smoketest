# tao-bot-smoketest — Conventions

A tiny Next.js demo store used to exercise Novus setup workflow + the
convention gate on bot-opened PRs. Keep edits small and surgical.

## Stack

- Next.js 15 (App Router), React 19, TypeScript strict mode.
- `zod` for runtime validation at any external boundary (request body,
  legacy serializers, persisted state).
- No state library — `useState` is enough for this demo.

## Type-safety rules (enforced)

- **No `as any`.** If you need a wider type, use `unknown` and narrow with a
  type guard or Zod parse.
- **No `: any` parameter or return annotations.** Either type the input
  properly or accept `unknown` and validate.
- **No `@ts-ignore` / `@ts-expect-error`.** Fix the type error.
- **No `as unknown as X` double casts.** Same reasoning.
- Prefer **Zod schemas as the source of truth** for any shape that comes
  from outside the module — `z.infer<>` the type so the runtime check and
  compile-time type stay in sync.

## Architecture rules

- **Don't add a state library.** Keep `useState` until something legitimately
  needs cross-page state. If you reach for one, justify it in the PR body.
- **Don't add a router library.** Next.js App Router covers what we need.
- **`lib/` is for pure functions.** No React imports there, no DOM access.
  Components consume `lib/` helpers.
- **One artifact per concern.** A cart helper file ≠ a discount engine ≠ a
  persistence layer. If you find yourself adding a second concern, split
  the file.

## Pendo tracking conventions

- Track events fire on **business actions**, not generic clicks. Names use
  `snake_case` (`checkout_completed`, `cart_item_added`).
- Add `pendo.track(...)` calls inline at the call site, not via a wrapper
  utility.
- Don't add `visitorId`/`accountId` to event properties — the Pendo agent
  attaches them automatically.

## Out-of-bounds

- Don't modify `next.config.js`, `tsconfig.json`, or `package.json` unless
  the task specifically calls for it.
- Don't touch this `CLAUDE.md`. If a rule needs to change, propose it in the
  PR description instead.
