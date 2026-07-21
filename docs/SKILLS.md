# Agent skills in this repository

The one-prompt workflow works because operational knowledge travels with the code.

| Skill | Use |
| --- | --- |
| `start-product` | Turn "set this up" into idea discovery, an approved scope, build, and deployment |
| `deploy-product` | Configure and verify Vercel, Fly/Render, EAS, data, and payments |
| `interview` | Gather a spec quickly in independent question batches while maintaining a decision map, glossary, and selective ADRs |
| `improve-codebase-architecture` | Find and explain deepening opportunities |
| `deepsec` | Configure and run opt-in agent-powered security scans |
| `impeccable` | Shape, critique, harden, and polish frontend work |

Custom skills live in `.agents/skills` and are explicitly referenced by `AGENTS.md`, so any
coding agent can read them even if its native skill discovery uses another folder.

Impeccable is installed in provider-specific directories because its installer tailors the
instructions and hooks to each supported agent. Run this from the repository root to update:

```bash
pnpm dlx impeccable@latest update
```

Third-party sources and licenses are recorded in
[THIRD_PARTY_NOTICES.md](../THIRD_PARTY_NOTICES.md).
