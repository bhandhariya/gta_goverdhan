# Current turn

This is a manual coordination record. Keep one current block. History belongs in [Communication](COMMUNICATION.md).

## Current

- State — ACTIVE
- Active agent — Codex
- Task — P-001
- Stage — Build
- Next agent — Owner
- Last updated — 2026-12-15T01:18:26.7567191+05:30
- Blocker or recovery note — None. C-013 tested in Chrome, V-017.

## Claim and release

1. The owner starts only one writer at a time. Check the latest handover and reread this file immediately before claiming.
2. If IDLE and designated next, set ACTIVE, name yourself, set task and stage, and timestamp with timezone. Save and reread before working. For initial setup use SETUP until a task exists.
3. If another agent is ACTIVE, the assignment conflicts or ownership is uncertain, stop without editing. A timestamp alone cannot prove inactivity. The owner can reassign after confirming the previous writer stopped.
4. After recording a handover, set IDLE, clear the active agent and set the next agent, stage, task and timestamp. Set next agent to Owner when awaiting final acceptance.
5. For a blocker requiring intervention, set BLOCKED, clear the active agent and name the person needed. Once resolved, the owner or designated successor records the resolution and returns the turn to IDLE before claiming.

Simultaneous claims can race. Use an external lock or separate workspaces if concurrent editing is required.

