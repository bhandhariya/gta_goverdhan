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
