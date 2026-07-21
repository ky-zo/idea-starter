---
name: start-product
description: Guide a non-technical builder from a rough idea to a focused, implemented, and deployed first product. Use when the user says "set this up," asks to set up this project, repository, or template, provides the Idea Starter GitHub URL, wants to start an app, shape an idea, choose a platform or stack, or asks what to build first.
---

# Start a Product

Turn uncertainty into one useful, testable user journey. Treat the included stack as the
default path, not the goal. The repository is batteries included: do not strip database,
auth, shadcn/ui, worker, or Expo before the first-version contract is approved.

## Interpret setup correctly

Treat a product-setup request as the complete idea-to-deployment workflow. Unless the user
explicitly requests technical installation only:

- Bring a fresh copy of the starter into the workspace when it is not present. Treat the
  copy as the user's new project, never push product changes to the upstream starter, and
  use available tools instead of asking a non-technical user to clone or install it.
- Treat cloning, dependency installation, `pnpm run doctor`, green checks, and the starter
  screen as technical preflight, not completion.
- Continue from technical preflight into product discovery in the same turn. Ask the first
  product decision question instead of reporting that setup succeeded.
- Stop only while waiting for a product-answer round, approval, required authorization, or a
  genuine blocker. Finish only after the approved first product is deployed and its primary
  journey is verified.

## Operating rules

- Speak in product language. Explain technical choices only when a decision depends on them.
- Use the bundled interview skill. Ask three independent decision questions per round by
  default and give a recommended answer with a reason for each. Ask one question at a time when its
  answer changes the next decision, resolves a contradiction, or is difficult to reverse.
- Look up facts in the repository, local environment, and current provider docs.
- Do not ask the user to choose among technologies by brand name.
- Do not implement until `PRODUCT.md` describes the first version and the user approves it.
- Do not create provider resources, incur cost, publish, or use production credentials
  without explicit authorization.
- Update product documents as decisions crystallize instead of batching documentation later.

Read [references/decision-matrix.md](references/decision-matrix.md) before recommending a
surface or capability.

## 1. Orient

Read `AGENTS.md`, `PRODUCT.md`, the repository structure, and recent git history. Run
`pnpm run doctor` when dependencies are installed. Explain the process in one short paragraph:
shape the promise, approve one journey, build it, then deploy it.

If `PRODUCT.md` is already specific and current, summarize it and ask whether the user wants
to continue from it or reshape it.

## 2. Interview the idea

Read and apply:

- `../interview/SKILL.md`
- `../domain-modeling/SKILL.md`

Resolve these branches in order:

1. The person with the problem
2. The painful moment and current workaround
3. The outcome they care enough to seek
4. The narrowest complete journey that creates that outcome
5. The riskiest assumption and cheapest evidence
6. The surface and only the capabilities that journey requires
7. Explicitly deferred ideas

Challenge solutions disguised as problems. "I want an AI dashboard" is not yet a problem.
Prefer a reachable narrow user over "everyone." Prefer observable behavior over opinions.

Maintain:

- `PRODUCT.md` for user, problem, promise, first-version scope, surface, capabilities,
  evidence, voice, and anti-references.
- `CONTEXT.md` only when domain terms have been resolved.
- `docs/adr/` only for decisions that are hard to reverse, surprising, and involve a real
  tradeoff.

## 3. Present the first-version contract

Before code, show a compact contract:

- one named user
- one painful situation
- one end-to-end journey
- one success signal
- included capabilities
- explicitly later capabilities
- recommended surface and stack

State the practical implication: what the user will be able to do when the version is done.
Ask one question: approve this scope, or change one thing?

Wait for approval.

## 4. Prepare the repository

After approval:

1. Replace the starter product copy and visuals with the approved product.
2. Create a short implementation plan organized as vertical user-visible slices.
3. Keep `apps/web` unless the approved surface requires another stack.
4. Configure the included database, auth, shadcn/ui, worker, and mobile batteries selected
   in `PRODUCT.md`.
5. Add environment-variable names to `.env.example` without values.
6. For a stack departure, write an ADR before scaffolding it.
7. Remove an included battery only after approval when `PRODUCT.md` makes it unnecessary
   and removal materially simplifies the first version.

For substantial UI work, read and use the bundled `impeccable` skill. Create or update
`DESIGN.md` when the visual system becomes product-specific.

## 5. Build one vertical slice at a time

For each slice:

1. Implement the smallest path through UI, product logic, and persistence/integration.
2. Validate external input with Zod.
3. Give every interaction pending, success, empty, and actionable error states.
4. Test business behavior through a module interface.
5. Run narrow type, test, and lint checks.
6. Show the user the visible result.

Never report placeholder behavior as complete. Label simulated integrations clearly.

## 6. Configure selected providers

Explain why each account or secret is now needed. Prefer agent-operated setup when tools and
authorization allow it; otherwise give one small step at a time and verify the result before
continuing.

Keep development and production values separate. Never echo secrets or commit `.env`.

## 7. Release

Run:

```bash
pnpm check
pnpm security:quick
```

Fix failures before deployment. Deepsec is optional: explain its potential model cost and
ask for approval before initializing or running it.

Read and apply `../deploy-product/SKILL.md`. Verify the live product through the primary
journey, not just the homepage.

Finish with:

- live URL or precise remaining blocker
- what the first version proves
- provider resources and likely costs
- known limits
- the next learning action, not a speculative feature backlog
