# Verification record

Use checks appropriate to the project. A manual walkthrough is suitable for observable behavior when documented. For each relevant [criterion](PROJECT.md), include a normal case and applicable edge or failure cases.

## Reproduction guide

- Required environment and setup —
- Standard commands or manual procedure —
- Safe test data and cleanup —
- Evidence directory or artifact location —

## Run template

- Test ID V-___ | timestamp | tester | task | criterion IDs
- Tested revision or snapshot and environment —
- Command or numbered steps, inputs and prerequisites —
- Expected result —
- Actual result, exit code if applicable and sanitized evidence —
- Result — PASS / FAIL / BLOCKED / SKIPPED
- Related finding, limitation or reason a check could not run —

Append every run separately, including failures. Retest fixes on the updated version and reference the earlier run. Independent verification requires the verifier to perform the checks themselves.

## Runs

- V-001 | 2026-12-15T00:15:50.6283170+05:30 | Codex | T-001 | AC-00 | v0.1 | PASS — PowerShell parsed both tables, compared criterion IDs, checked earlier dependencies, unique rows, assignees, next actions and local links. Expected and observed 16 tasks and 11 criteria. Document checks only. No geographic or gameplay tests.
- V-002 | 2026-12-15T00:23:31.5252393+05:30 | Codex | T-001 v0.2 | AC-00 | PASS — Checked 16 roadmap rows and AC-00 through AC-13 in both documents. No prior ambient requirement or device identifiers in brief. No runtime or field tests.
- V-003 | 2026-12-15T00:25:19.3285756+05:30 | Codex | PASS — Verified prompt requirement in both AGENTS.md and COMMUNICATION.md.
