# Agent handovers

Append entries in chronological order. Never overwrite earlier messages. Use timestamps with timezone and consecutive IDs starting at H-001. The owner manually triggers the next agent.

## Entry template

- H-___ | timestamp | from → to | task | stage
- Outcome and current task state —
- Files changed and revision or snapshot —
- Checks run and test IDs —
- Findings, decisions and unresolved risks —
- Exact next action and expected result —
- Blocker or owner input needed, if any —

Update [Status](STATUS.md) last. The next agent should confirm that the referenced version still matches the workspace.

## Entries

- H-001 | 2026-12-15T00:15:50.6283170+05:30 | Codex → Gemini | T-001 | IN_REVIEW — Review PROJECT.md and TASKS.md v0.1 against D-001. C-001 and V-001 cover planning only. Check pilot versus full scope, evidence feasibility and dependencies. Log review in REVIEW.md and pass to Grok if clear. No map surveyed or engine chosen.
