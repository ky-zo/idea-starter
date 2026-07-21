---
name: interview
description: Run a fast, decision-aware interview that turns an incomplete idea or plan into a detailed, validated specification while maintaining a domain glossary and only the architectural decision records that matter. Use when the user asks to be interviewed, shape an idea, discover requirements, create a spec, resolve product or technical decisions, or gather knowledge before implementation.
---

# Interview

Turn uncertainty into an implementation-ready specification without making the user answer
questions that tools or the repository can answer. Move quickly by batching independent
decisions, while slowing down whenever one answer changes the next question.

<instructions>$ARGUMENTS</instructions>

## 1. Orient before asking

- Treat `<instructions>` as the objective and scope of the interview.
- Read relevant existing specifications, `CONTEXT.md`, ADRs, code, and recent decisions.
- Discover facts with available tools. Ask the user for preferences, intent, constraints, and
  decisions—not facts that can be inspected.
- Separate confirmed facts, user decisions, recommendations, assumptions, and open questions.
  Never silently promote a recommendation or assumption into a decision.

## 2. Build a dependency-aware question map

Track the interview as decision nodes with: topic, status, dependencies, recommendation,
answer, rationale, and what the answer unlocks.

- Resolve foundational decisions before their dependents.
- Batch only sibling questions whose prerequisites are already known and whose answers cannot
  invalidate or materially change one another.
- Never batch question B with question A when A could make B irrelevant, change B's choices,
  or require a deeper follow-up first.
- Re-plan the remaining questions after every answer round. Do not follow a static questionnaire.

## 3. Ask fast, coherent rounds

Use the environment's structured question tool when available. Otherwise use clearly numbered
questions that can be answered compactly, such as `1A, 2C, 3: free-form answer`.

- Default to **three independent questions per round**.
- Ask four only when the interface supports it and every question is short and low effort.
- Ask exactly one question when it is dependent, high-impact, difficult to reverse, resolves a
  contradiction, or sharpens an overloaded domain term.
- Group each round around one theme. Do not mix unrelated strategy, visual taste, and technical
  detail merely to reach the batch size.
- Skip obvious questions. Probe consequences, edge cases, tradeoffs, failure modes, and excluded
  scope that materially affect the result.

For every decision question:

1. Say briefly why it matters now.
2. Recommend one answer and explain why it best fits the known context.
3. Offer two to four genuinely distinct choices and attach one short, plain-language impact or
   tradeoff to every choice—not only the recommendation.
4. Allow a free-form answer or correction.

After each round, reconcile partial answers, contradictions, and newly introduced terms. Summarize
what became decided and what remains uncertain, update the documents, then ask the next smallest
useful round. Re-ask only unanswered or ambiguous parts.

## 4. Capture knowledge as it crystallizes

### Specification and decision map

Use the repository's established product/specification file. Prefer `PRODUCT.md` for product
discovery and `SPEC.md` when no convention exists. Update it after every round rather than writing
everything at the end.

Include a compact decision map with these fields:

| ID | Decision | Status | Depends on | Recommendation | Chosen answer and rationale | Unlocks |
| --- | --- | --- | --- | --- | --- | --- |

Use `open`, `proposed`, and `confirmed` honestly. Keep facts, scope, user journeys, constraints,
acceptance evidence, deferred ideas, and unresolved questions in their appropriate spec sections;
do not turn `CONTEXT.md` into a catch-all.

### Glossary

Create or update `CONTEXT.md` lazily when the first project-specific term is resolved.

- Choose one canonical term and define it in one or two sentences.
- List misleading synonyms under `_Avoid_` when useful.
- Include domain language only, never implementation details or general programming terms.
- Challenge fuzzy or conflicting language immediately and verify claimed behavior against code.
- Use a `CONTEXT-MAP.md` and context-local glossaries only when the repository already has, or
  clearly needs, multiple bounded contexts.

### ADRs

Create an ADR only after the user chooses a direction and all three conditions hold:

1. Reversing it later would be meaningfully expensive.
2. A future reader would find it surprising without the reason.
3. Genuine alternatives were rejected for a real tradeoff.

Store ADRs as sequentially numbered `docs/adr/NNNN-slug.md` files. The default ADR is only a title
and one to three sentences covering context, decision, and why. Add status, alternatives, or
consequences only when they preserve useful information. Do not create ADRs for routine, reversible,
or obvious choices.

## 5. Finish at implementation readiness

Continue until the decisions needed for the requested scope are confirmed, dependencies are
resolved, important terms are unambiguous, relevant edge cases have been tested with concrete
scenarios, and success can be evaluated. Do not exhaustively decide speculative future work.

Before finishing:

- check the spec, glossary, ADRs, and code for contradictions;
- show the confirmed scope, remaining assumptions, explicit exclusions, and unresolved blockers;
- write the final specification to disk; and
- request approval before implementation when the governing workflow has an approval gate.

Do not begin implementation merely because the interview is complete unless the user explicitly
requested it and any required scope approval has been given.
