# Task board

One row per task. Keep IDs stable, starting at T-001. Link each task to [project criteria](PROJECT.md) and evidence by ID. The current writer is listed in [Status](STATUS.md).

| ID | Outcome | Criteria | Dependencies | Assignee | State | Evidence / findings | Next action |
| --- | --- | --- | --- | --- | --- | --- | --- |
| T-001 | Requirements v0.5 | AC-00 | — | Grok | PENDING | H-012, D-007 | Review deferred until after demo. Prior history in CHANGELOG.md |
| T-002 | Include GDO, station road and both rail exits. Define town polygon, pilot endpoints and exits | AC-01 | T-001 | Codex | PENDING | — | Publish numbered sectors and dated overlay. Exclude deferred circuit work |
| T-003 | Inventory railway geometry, station photos and crossings in evidence and rights register | AC-01, AC-04, AC-11 | T-002 | Codex | PENDING | — | Register tracks, station views, crossings, roads, facades and spot heights. Reserve six rail checkpoints and request missing views |
| T-004 | Evaluate engine support for 2 GB GPUs and the 6 GB development PC | AC-09, AC-10 | T-002 | Codex | PENDING | — | Compare visual baseline, tier budgets, streaming, licensing and disk headroom. Record owner decision before setup |
| T-005 | Create reproducible project and metric map importer | AC-02 | T-003, T-004 | Codex | PENDING | — | Test double precision EPSG:32643, origin shifts, seams, scale, elevation datum and D-006 vertical limits |
| T-006 | Build pilot streets in simple geometry | AC-02, AC-03 | T-005 | Codex | PENDING | — | Overlay junctions, widths, ghats and collision. Resolve survey discrepancies |
| T-007 | Add walking, camera and recovery | AC-05 | T-006 | Codex | PENDING | — | Walk pilot in both directions and test narrow lanes |
| T-008 | Add compact car and travel restrictions | AC-05 | T-007 | Codex | PENDING | — | Test driving, parking, entry, exit and blocked approaches |
| T-009 | Recreate pilot facades and sightlines | AC-04 | T-008 | Codex | PENDING | — | Verify real place and building names, track temporary labels, budget all tiers and show matched clear-weather views plus an unassisted local walkthrough for owner review |
| T-010 | Build bilingual map and route guidance | AC-06 | T-009 | Codex | PENDING | — | Compare both travel modes and rerouting against reference paths |
| T-011 | Build GDO station, platforms and mapped tracks during town expansion | AC-11, AC-01, AC-02, AC-03, AC-04 | T-010 | Codex | PENDING | — | Include ridge. Require AC-01 through AC-04 per town sector and AC-11 for rail before T-013 and T-016 |
| T-012 | Deferred Parikrama circuits for a future release | AC-01, AC-02, AC-03, AC-04, AC-06 | T-011 | Codex | PENDING | — | Wait for future scope activation before surveying loops |
| T-013 | Add running trains, crossing traffic, street activity, lighting and vehicle-only audio | AC-07, AC-12, AC-13 | T-011 | Codex | PENDING | — | Test clear daylight and evening, rolling sound on by default, train stops, lane caps, yielding, track recovery, mute and 100 m cutoff |
| T-014 | Implement parcel activity, settings and local saves | AC-08 | T-013 | Codex | PENDING | — | Test backup recovery, presets, language changes and mission restart |
| T-015 | Benchmark market and train runs on a physical 2 GB GPU and separately on the 6 GB PC | AC-09, AC-02, AC-04 | T-014 | Codex | PENDING | — | Check D-006 at 720p Low, 30 FPS and p95 ≤33.3 ms in both runs. Compare geometry |
| T-016 | Package release candidate and verify all criteria | AC-01, AC-02, AC-03, AC-04, AC-05, AC-06, AC-07, AC-08, AC-09, AC-10, AC-11, AC-12, AC-13 | T-015 | Codex | PENDING | — | Clean install, independent regression, close findings and submit for owner acceptance |

## Playable prototype | D-007

P-001 | Owner playtest | READY_FOR_OWNER | V-015, V-016, C-012 | Open index.html to inspect realistic graphics, Daan Ghati Mandir (1:1 OSM footprint), bazaar shops, and MDR143W road; share missing local facade photos for exact shop matching.

## Milestones and review

1. T-001 to T-004 — Agree on geography, evidence gaps, platform, budget and engine. Estimate effort after coverage is known.
2. T-005 to T-009 — Demonstrate a recognizable playable pilot. Resolve layout mismatches before repeating the pipeline across town.
3. T-010 to T-012 — Complete navigation and town. T-012 is deferred and does not block T-013 or T-016. Track each sector separately in the evidence register.
4. T-013 to T-016 — Complete activities, performance and delivery. Preserve map scale during optimization.

Assignee means current or initial responsible agent. For each row follow Codex build → Gemini review → Grok independent verification → Codex final checks → owner acceptance. Update the row and STATUS.md on each handover. Dependencies require accepted upstream work. Record stage-specific checks for partial criteria and repeat them on the full build. Keep unverified locations open.

## State transitions

- PENDING → IN_PROGRESS → IN_REVIEW → VERIFYING → READY_FOR_OWNER → DONE
- Return to IN_PROGRESS for fixes. Send changed work through review and verification again.
- Use BLOCKED from any unfinished state. Record the cause, previous state and resume condition in the handover.
- READY_FOR_OWNER requires verified criteria, recorded test results and no unresolved blocking findings. List remaining limitations.
- DONE requires owner acceptance recorded in [Decisions](DECISIONS.md). A skipped or unavailable check does not count as a pass.
- P-001 | READY_FOR_OWNER | C-013, V-017 | Playtest the repaired entrance and station.
- P-002 | READY_FOR_OWNER | V-018, C-014 | Drive from temple and play Bazaar Delivery.
- P-002 | READY_FOR_OWNER | C-015 V-019 | Inspect models with mouse wheel and P.
- P-003 | READY_FOR_OWNER | V-020 C-016 | Preview surfaces, damage and speed modes.
- P-004 | READY_FOR_OWNER | V-021 C-017 | Playtest with 4 or 5 and dashboard BOOST.
- P-005 | READY_FOR_OWNER | V-022 C-018 | Driving and drift playtest.
- P-006 | READY_FOR_OWNER | V-023, C-019 | Playtest solo upgrades: U paint, H horn, F3 FPS/p95 profiler, Esc 10-place turn-by-turn nav & Mandir circuit, Evening lamps/headlights, Giriraj ridge, and Reset Save.
- P-007 | READY_FOR_OWNER | V-024, C-020 | Playtest G vehicle switch, Q/Z signals, 3D nav ribbon, Passenger taxi, Photo Mode filters/FOV, GDO FOB, and deploy to GitHub Pages.
- P-008 | READY_FOR_OWNER | V-025, C-021 | Playtest Photo PNG/Sun/Vignette, L high-beam, T hazards, Backspace recovery, F1 help, Export/Import Save, Touch UI, and push main for GitHub Pages deploy.
- P-009 | READY_FOR_OWNER | V-026, C-022 | Playtest Wave 2: 3D cockpit, custom hatchback, Morning/Noon/Evening lighting, free-fly Photo Mode, side-street AI traffic, and shopkeepers.
- P-006 | READY_FOR_OWNER | V-023 C-019 | Cockpit, repair and boost playtest.
