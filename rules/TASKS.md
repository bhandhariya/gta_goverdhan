# Task board

One row per task. Keep IDs stable, starting at T-001. Link each task to [project criteria](PROJECT.md) and evidence by ID. The current writer is listed in [Status](STATUS.md).

| ID | Outcome | Criteria | Dependencies | Assignee | State | Evidence / findings | Next action |
| --- | --- | --- | --- | --- | --- | --- | --- |

## State transitions

- PENDING → IN_PROGRESS → IN_REVIEW → VERIFYING → READY_FOR_OWNER → DONE
- Return to IN_PROGRESS for fixes. Send changed work through review and verification again.
- Use BLOCKED from any unfinished state. Record the cause, previous state and resume condition in the handover.
- READY_FOR_OWNER requires verified criteria, recorded test results and no unresolved blocking findings. List remaining limitations.
- DONE requires owner acceptance recorded in [Decisions](DECISIONS.md). A skipped or unavailable check does not count as a pass.
