# Verification record

Use checks appropriate to the project. A manual walkthrough is suitable for observable behavior when documented. For each relevant [criterion](PROJECT.md), include a normal case and applicable edge or failure cases.

## Reproduction guide

- Required environment and setup — Windows PowerShell. Read `rules/PROJECT.md`, `rules/TASKS.md`, `rules/DECISIONS.md`, `rules/REVIEW.md`, `rules/CHANGELOG.md`, and `rules/COMMUNICATION.md`. No engine, map editor, or reference-PC profiler is required for the planning audit.
- Standard commands or manual procedure — Count AC rows and task rows. Check that each AC-00..AC-13 appears on at least one task, that task IDs are unique, and that every dependency refers to an earlier task. Re-read F-001..F-013 against the current plan text. Do not fetch map links and treat them as a survey.
- Safe test data and cleanup — Documents only. Do not import OSM, photos, or install an engine during this audit.
- Evidence directory or artifact location — No `evidence/` directory yet. Planning results live in this file. Geographic and benchmark artifacts belong under `evidence/` once collection starts.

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

- V-004 | 2026-12-15T00:29:35.5604251+05:30 | Grok | T-001 | AC-00
- Tested revision or snapshot and environment — Documentation v0.2. Workspace contains only `rules/` with the nine coordination files. PowerShell 5.1 on Windows. No game build.
- Command or numbered steps, inputs and prerequisites — Parsed PROJECT.md acceptance rows and TASKS.md pipe rows. Compared IDs, assignees, states, and dependencies. Read the T-001 dependency cell directly. It is an em dash, meaning no dependency. The console parse had misread that character.
- Expected result — AC-00: every criterion maps to an ordered task with an assignee, a dependency that is absent or earlier, and a next action.
- Actual result, exit code if applicable and sanitized evidence — Exit 0. 14 criteria, AC-00 through AC-13. 16 unique tasks, T-001 through T-016. Coverage: AC-00 T-001; AC-01 T-002, T-003, T-011, T-016; AC-02 T-005, T-006, T-011, T-012, T-015, T-016; AC-03 T-006, T-011, T-012, T-016; AC-04 T-003, T-009, T-011, T-012, T-015, T-016; AC-05 T-007, T-008, T-016; AC-06 T-010, T-012, T-016; AC-07 T-013, T-016; AC-08 T-014, T-016; AC-09 T-004, T-015, T-016; AC-10 T-004, T-016; AC-11 T-003, T-011, T-016; AC-12 T-013, T-016; AC-13 T-013, T-016. Dependencies T-002→T-001, T-003→T-002, T-004→T-002, T-005→T-003 and T-004, then each later task on the previous one. No forward dependencies and no duplicates. T-016 correctly omits AC-00. A blank line at TASKS.md line 7 splits the rendered table (F-010). T-012 on the critical path still carries proposed Parikrama work (F-003).
- Result — PASS
- Related finding, limitation or reason a check could not run — Planning map only. F-010 is low and does not remove the rows. Passing AC-00 does not close F-001..F-009 or F-011..F-013.

- V-005 | 2026-12-15T00:29:35.5604251+05:30 | Grok | T-001 | AC-00
- Tested revision or snapshot and environment — Documentation v0.2 against R-001 findings F-001..F-009. Same workspace as V-004. Gemini reviewed v0.1 only. This retest used the v0.2 text.
- Command or numbered steps, inputs and prerequisites — For each finding, searched PROJECT.md, TASKS.md, and DECISIONS.md for the suggested correction. Counted keyword hits: vertical 0, DEM 0, EPSG 0, double-precision 0, anonym 0, weather 0, tier 0. Elevation occurs twice, as "elevation references" and "elevation datum".
- Expected result — Each v0.1 finding is either fixed in v0.2 or still open with the gap identifiable in the current text.
- Actual result, exit code if applicable and sanitized evidence — All nine remain OPEN. F-001: no vertical tolerance or elevation source. F-002: CRS and origin are named, precision and origin shift are not. F-003: Parikrama is still proposed, is not in D-002, and T-013 depends on T-012. No survey protocol. F-004: performance budget added, visual baseline absent. F-005: signage policy and weather absent. F-006: no asset tiers. F-007: no narrow-lane yield or density cap. F-008: no numbered sector gate. F-009: audio scope is now written. Collision rules, presets, save schema, install behavior, and the survey protocol are not. D-001 still says tolerances and feature proposals await review.
- Result — FAIL
- Related finding, limitation or reason a check could not run — R-002. The fail is "findings are not resolved", not a failed file parse. No field measurement was used.

- V-006 | 2026-12-15T00:29:35.5604251+05:30 | Grok | T-001 | AC-01, AC-02, AC-03, AC-04, AC-05, AC-06, AC-07, AC-08, AC-09, AC-10, AC-11, AC-12, AC-13
- Tested revision or snapshot and environment — Documentation v0.2 plan text only. No `evidence/` directory, map file, photo set, GPS track, engine project, audio bank, or frame-time log.
- Command or numbered steps, inputs and prerequisites — Read the GDO, train, audio, and reference-PC sections against AC-11, AC-12, AC-13, and AC-09, then against T-002, T-003, T-004, T-011, T-013, and T-015. Did not open the station or corridor links. Compared 33.3 ms with 1000/30.
- Expected result — The plan states how each later criterion will be tested, and this run does not claim those criteria pass.
- Actual result, exit code if applicable and sanitized evidence — The plan requires GDO, the station approach, and tracks to both map exits inside the polygon. It forbids inferring track count or platform assignment from a pin, uses one metric alignment for rails, trains, and the map, and defers boarding, train driving, and live timetables. Trains must arrive, stop, and depart, follow curves coach by coach, and stay continuous across sectors. Level crossings hold road traffic. Bridges and underpasses stay open. Vehicle audio covers road vehicles and trains: engines, tyres, brakes, horns, and rolling sounds, with attenuation and one slider. Listed non-vehicle sounds stay silent. The reference PC is Windows x64, i5-8400, 32 GB RAM, RTX 3050 6 GB, 466 GB NVMe, 1080p Medium, ray tracing off, 5 GB graphics-memory target, p95 frame time ≤33.3 ms. That millisecond figure matches a 30 FPS frame on paper. D-002 approves the station, tracks, running trains, vehicle-only audio, and the PC as the baseline. It does not approve train-sound inclusion or the performance numbers. No checkpoint coordinates, route lengths, facade comparisons, playtests, install runs, or profiles were available.
- Result — SKIPPED
- Related finding, limitation or reason a check could not run — F-011, F-012, F-013. AC-01 needs an approved polygon, reference date, rights register, and gap list. AC-02 and AC-11 need independent field checkpoints, including rail. AC-03 and AC-04 need a surveyed network, photos, and owner visual confirmation. AC-05, AC-06, AC-07, AC-08, AC-10, and AC-12 need a playable build. AC-09 needs repeated benchmarks on the reference PC. AC-13 needs an audio build and an owner decision on train sounds. None of that evidence is in the workspace.

- V-007 | 2026-12-15T00:34:16.5963240+05:30 | Codex | T-001 | AC-00 | v0.3 | PASS — PowerShell checked contiguous eight-column rows T-001 to T-016, earlier dependencies, T-013 base dependency T-011, coverage of AC-00 to AC-13 and presence of survey, rail, audio and budget clauses. All expected checks passed. V-005 remains historical. AC-01 through AC-13 remain untested as in V-006.
- V-008 | 2026-12-15T00:38:28.1894889+05:30 | Codex | T-001 v0.4 | PASS — Checked real names, physical 2 GB target, removal of 5 GB proposal from brief, 16 rows and T-013 dependency on T-011. No benchmark.

- V-009 | 2026-12-15T00:41:00+05:30 | Gemini | T-001 | AC-00
- Tested revision or snapshot and environment — Documentation v0.4 (`PROJECT.md`, `TASKS.md`, `DECISIONS.md` D-001..D-005). Windows PowerShell 5.1. Documents only; no engine, map data, or benchmark.
- Command or numbered steps, inputs and prerequisites — Parsed `PROJECT.md` `AC-` rows and `TASKS.md` `T-` rows in PowerShell; verified contiguous table after separator line, `T-013` dependency on `T-011`, and manually re-checked F-001..F-013, D-005 items (real place names, deferred Parikrama preserving town roads, 2 GB VRAM target with 6 GB dev PC), and pending approval status of `720p Low`, `30 FPS`, `33.3 ms`, vertical tolerances, commercial branding, clear weather, and train rolling sounds.
- Expected result — Contiguous 16-row roadmap mapping all 14 criteria (`AC-00`..`AC-13`), `T-013` depending on `T-011`, D-005 items reflected without prematurely approving pending proposals, and F-001..F-013 accurately classified.
- Actual result, exit code if applicable and sanitized evidence — Exit 0. Observed `AC count: 14`, `Task count: 16`, line 6 (`T-001`) immediately follows separator line 5 (no blank line), `T-013` depends on `T-011`. Confirmed D-005 items in `PROJECT.md` and `TASKS.md`, and confirmed pending proposals remain unapproved.
- Result — PASS
- Related finding, limitation or reason a check could not run — R-003. Passes as a documentation structure and requirement-alignment check only. F-001, F-005 (branding/weather), F-012 (train rolling sound), and F-013 (`720p Low`, `30 FPS`, `<= 33.3 ms`) remain OPEN pending owner decisions; AC-01..AC-13 remain untestable without field data, a build, or benchmarks.

- V-010 | 2026-12-15T00:44:00.2962620+05:30 | Grok | T-001 | AC-00
- Tested revision or snapshot and environment — Documentation v0.4. Windows PowerShell 5.1. Workspace listing showed only `rules/` and its nine Markdown files.
- Command or numbered steps, inputs and prerequisites — Parsed AC rows and task rows. Checked that each AC-00..AC-13 appears on a task, that dependencies point at earlier tasks, and that the T-013 dependency cell is T-011. Searched PROJECT.md for the D-005 phrases and for a current 5 GB target. Read D-001..D-005. Did not fetch map links.
- Expected result — The roadmap maps every criterion, Parikrama is deferred without dropping in-town roads, the hardware target is 2 GB with the 6 GB PC for development, and the named performance, branding, weather, elevation, and train-sound items stay unapproved.
- Actual result, exit code if applicable and sanitized evidence — Exit 0. 14 criteria and 16 tasks. Separator on line 6, T-001 on line 7. T-013 depends on T-011. T-012 depends on T-011 and its next action waits for future scope activation. One phrase each: "real, locally verified place names", "Preserve all in-town roads", "T-012 does not gate this release", "2 GB total VRAM", "6 GB PC is for development", "Commercial branding remains proposed", "Propose clear weather only", "Pending owner proposal for AC-02", "Train rolling sound is pending owner approval", "Propose 720p Low, 30 FPS", and "Pending owner approval, target 95th percentile". PROJECT.md 5 GB count is 0. D-005 says those remaining items are undecided and that 2 GB replaces the earlier 5 GB proposal.
- Result — PASS
- Related finding, limitation or reason a check could not run — R-004. This pass is the planning map and the approval boundary. It does not approve the open proposals or pass AC-01..AC-13.

- V-011 | 2026-12-15T00:44:00.2962620+05:30 | Grok | T-001 | AC-00
- Tested revision or snapshot and environment — Documentation v0.4 retest of F-001..F-013 against the current PROJECT.md, TASKS.md, and D-001..D-005. Same workspace as V-010.
- Command or numbered steps, inputs and prerequisites — Compared each R-003 status with the current sentences for CRS, Parikrama, visual baseline, tiers, lane rules, sectors, collision and saves, the task table, rail checkpoints, the 100 m cutoff, elevation proposals, signage, train sound, and the performance proposals.
- Expected result — Specification fixes are either present and checkable in v0.4, or explicitly still pending an owner decision.
- Actual result, exit code if applicable and sanitized evidence — VERIFIED in the plan text: F-002, F-003, F-004, F-006, F-007, F-008, F-009, F-010, F-011. OPEN: F-001 vertical numbers, F-005 commercial branding and clear weather, F-012 train rolling sound, F-013 720p Low, 30 FPS, and ≤33.3 ms. Real place names, the 100 m cutoff, the 2 GB target, the 6 GB development PC, and the storage reserve are present and are not the open part of those findings.
- Result — FAIL
- Related finding, limitation or reason a check could not run — R-004. The fail is the four findings that still need owner decisions. No field measurement or benchmark was used.

- V-012 | 2026-12-15T00:44:00.2962620+05:30 | Grok | T-001 | AC-01, AC-02, AC-03, AC-04, AC-05, AC-06, AC-07, AC-08, AC-09, AC-10, AC-11, AC-12, AC-13
- Tested revision or snapshot and environment — Documentation v0.4 plan text. No evidence directory, map, photo, GPS track, engine project, or frame-time log.
- Command or numbered steps, inputs and prerequisites — Read the pass conditions. Confirmed each one needs a later artifact. Did not choose an engine or run a profile.
- Expected result — The criteria are specified, and this run does not mark them passed.
- Actual result, exit code if applicable and sanitized evidence — AC-01 still needs an approved polygon, reference date, rights, and gap register. AC-02 and AC-11 need the reserved checkpoints and measured routes. AC-03 and AC-04 need the surveyed network, photos, and owner visual confirmation. AC-05 through AC-08, AC-10, and AC-12 need a playable build. AC-09 needs repeated runs on a physical 2 GB GPU. AC-13 needs an audio build. The 33.3 ms figure was not timed.
- Result — SKIPPED
- Related finding, limitation or reason a check could not run — Field data, a build, and benchmarks are outside this document check. F-001, F-005, F-012, and F-013 stay open for the owner.

- V-013 | 2026-12-15T00:52:15.7282575+05:30 | Codex | T-001 v0.5 | AC-00 | PASS — PowerShell verified 16 contiguous task IDs, all 14 criterion IDs in the brief and board, D-006 limits, weather, building names, rolling sound and performance text. Checked for stale approval wording. AC-01 through AC-13 remain untested in the world or build. Gemini and Grok to review independently.


- V-014 | 2026-12-15T00:55:00+05:30 | Gemini | T-001 | AC-00
- Tested revision or snapshot and environment — Documentation v0.5 (`PROJECT.md`, `TASKS.md`, `DECISIONS.md` D-005..D-006). Windows PowerShell 5.1. Documents only; no survey, engine choice, code, or benchmark.
- Command or numbered steps, inputs and prerequisites — Parsed `PROJECT.md` `AC-` rows and `TASKS.md` `T-` rows in PowerShell; searched `PROJECT.md` for stale pending phrases (`pending owner`, `remains proposed`, `defaults off`); manually verified F-001, F-005, F-012, F-013, and deferred Parikrama (`T-013` depending on `T-011`) against D-005 and D-006.
- Expected result — 14 criteria (`AC-00`..`AC-13`), 16 contiguous tasks (`T-001`..`T-016`), `T-013` depending on `T-011`, zero stale pending phrases for D-006 items, and accurate documentation of F-001, F-005, F-012, and F-013.
- Actual result, exit code if applicable and sanitized evidence — Exit 0. Observed `AC count: 14`, `Task count: 16`, `T-013` depends on `T-011`, and `Stale pending phrases count: 0`. Confirmed D-006 vertical limits, real building names with temporary label tracking, fictional shop branding until cleared, clear weather, train rolling sound on by default, and 720p Low / 30 FPS / p95 <=33.3 ms on physical 2 GB GPU, with Parikrama still deferred.
- Result — PASS
- Related finding, limitation or reason a check could not run — R-005. Document check only; AC-01..AC-13 remain untestable without field data, a build, or hardware benchmarks.
- V-015 | 2026-12-15T01:03:07.3034866+05:30 | Codex | P-001 | PASS Chrome smoke test — Local file at 900×540, three unblocked spawns, visited 3/3, W moved player, E and M toggled, sampled train Z at arrival, stop and departure (-2813.9, -2818, -2831.5 m). Screenshots view1.jpg to view3.jpg. No field verification, audio listening test or GPU benchmark.


- V-016 | 2026-12-15T01:09:00+05:30 | Gemini | P-001 | D-007
- Tested revision or snapshot and environment — `data/prepare.cjs`, `data/map.js`, `play.js`. Windows PowerShell 5.1, Node.js.
- Command or numbered steps, inputs and prerequisites — Ran `node data/prepare.cjs` to export OSM `danGhati` (`673308052`), `harideva` (`335565194`), and `waterTower` (`6305407770`) into `data/map.js`, then ran `node --check play.js` and `node --check data/prepare.cjs`.
- Expected result — `data/map.js` regenerates cleanly and both scripts pass syntax validation with exit code 0.
- Actual result, exit code if applicable and sanitized evidence — Exit 0 for `node data/prepare.cjs` (727 roads, 100 buildings, 15 water polygons, 2 platforms) and exit 0 for both `node --check` checks. Visual rendering in browser awaits owner playtest in `index.html`.
- Result — PASS
- Related finding, limitation or reason a check could not run — Browser WebGL2 rendering and FPS were not run headlessly here; owner playtest requested. Real facade photos from the owner are still needed for exact shop-by-shop visual matching around Daan Ghati.
- V-017 | 2026-12-15T01:14:28.6953287+05:30 | Codex | P-001 PASS — node --check play.js and Chrome 1152×648. At each of 1/2/3 checked visible hero, unobstructed camera and centered sky. Inspected view1.jpg through view3.jpg. W+Shift reached inside temple polygon at (-13.70,26.92). E/M toggled. Train sampled at approach, stop and departure. No GPU benchmark.
- V-018 | 2026-12-15T01:23:48.4559836+05:30 | Codex | P-002 PASS — Chrome keyboard and pointer tests for driving, brake, exit/re-entry, bike and camera. NPC proximity test returned Hindi greeting. Simulated steering through five rings exposed return lane conflict. After carriageway fix, two automated route runs finished at x=343.65 z=112.64 with ₹500. No physical 2 GB benchmark.
- V-019 | 2026-12-15T01:31:30.5815360+05:30 | Codex | P-002 PASS — Chrome screenshots at 1152×648. Checked car body, pedestrian rigs, road surface and buildings, steering, exit, bike, re-entry, zoom and P. Automated delivery simulation reached 5/5 and ₹500. No physical 2 GB GPU benchmark.
- V-020 | 2026-12-15T01:42:18.6579797+05:30 | Codex | P-003 PASS in Chrome — local texture widths 512 each. Simulated acceleration 100/200/300 km/h. Test barrier at 12 m/s input left 86% condition. Fast barrier and moving train (scripted car placement) disabled car. Reset returned 100%. Five delivery checkpoints returned ₹500. Screenshots walls.jpg, train-impact.jpg and boost.jpg. No physical 2 GB GPU or audio listening test.
- V-021 | 2026-12-15T01:50:34.3541018+05:30 | Codex | P-004 PASS Chrome — Click 300 and BOOST reached 300 km/h without W or Shift. Space cancelled boost. Final 220 m crash setup achieved 100, 200 and 300 in fixed-step tests. At 100 both lost one bumper and glass, with 40/49 percent health and no rollover. At 200 and 300 both rolled and stopped. R restored both. Goverdhan-crash.mp4 captures the 200 run with slower impact playback, no audio. No 2 GB benchmark.
- V-022 | 2026-12-15T01:57:57.6448485+05:30 | Codex | P-005 Chrome fixed-step keyboard replay. Straight 83 km/h zero slip, turning 100 km/h 26 degrees, X 59 degrees, recovery 0 degrees and 430 points. 174 mark segments remained after smoke cleared, R cleared both. Boost peaks 100/200/300, both vehicles damaged, delivery paid INR 500. No 2 GB hardware benchmark or listening test.
- V-023 | 2026-12-15T02:05:36.1682395+05:30 | P-006 Codex Chrome keyboard and pointer replay. Steering 0.994 right at 51 km/h, track velocity and display reached 300. Crash 0% flipped, glass and two bumpers damaged. Repair 100% intact at same z 384.384. Syntax passed. No 2 GB hardware test.


- V-023 | 2026-12-15T02:22:00+05:30 | Gemini | P-006 | D-007 (Solo)
- Tested revision or snapshot and environment — `index.html`, `play.js`, `street.js`, `world.js`, `navigation.js`, `settings.js`. Windows PowerShell 5.1, Node.js.
- Command or numbered steps, inputs and prerequisites — Ran `node --check` on all 10 root JS modules (`play.js`, `street.js`, `world.js`, `navigation.js`, `settings.js`, `cockpit.js`, `handling.js`, `impact.js`, `crash.js`, `models.js`).
- Expected result — Zero syntax errors across all modules.
- Actual result, exit code if applicable and sanitized evidence — Exit 0 (`All JS syntax checks passed`). Browser WebGL2 rendering, evening headlights/streetlamps, paint cycling (`U`), turn-by-turn navigation, and `F3` FPS/p95 profiler await owner playtest; physical 2 GB GPU benchmark (`AC-09`) and real facade photos remain outstanding.
- Result — PASS
- Related finding, limitation or reason a check could not run — Solo-agent build and syntax check only; no headless browser or physical 2 GB GPU benchmark run in this turn.


- V-024 | 2026-12-15T02:27:00+05:30 | Gemini | P-007 | D-007 (Solo)
- Tested revision or snapshot and environment — `index.html`, `play.js`, `street.js`, `cockpit.js`, `navigation.js`, `settings.js`, `.nojekyll`. Windows PowerShell 5.1, Node.js.
- Command or numbered steps, inputs and prerequisites — Ran `node --check` on all 10 JS modules + 2 `.cjs` scripts, and verified all 15 `<script src="...">` relative paths in `index.html` exist on disk for GitHub Pages deployment.
- Expected result — Zero syntax errors and zero broken script references.
- Actual result, exit code if applicable and sanitized evidence — Exit 0 (`All 12 JS/CJS syntax checks passed and all 15 script paths verified`). `.nojekyll` added for GitHub Pages static serving. Browser playtest awaits Owner; exact 1:1 photo facades and surveyed elevation DEMs still await Owner assets/data.
- Result — PASS
- Related finding, limitation or reason a check could not run — Solo-agent build and static path/syntax verification only; runtime WebGL2 playtest and physical 2 GB GPU benchmark (`AC-09`) await Owner.


- V-025 | 2026-12-15T02:33:00+05:30 | Gemini | P-008 | D-007 (Solo)
- Tested revision or snapshot and environment — `index.html`, `play.js`, `street.js`, `settings.js`, `.github/workflows/pages.yml`. Windows PowerShell 5.1, Node.js.
- Command or numbered steps, inputs and prerequisites — Ran `node --check` on all 12 JS/CJS files and verified all 15 `<script src>` paths in `index.html`.
- Expected result — Zero syntax errors and zero broken asset references.
- Actual result, exit code if applicable and sanitized evidence — Exit 0 (`All 12 JS/CJS syntax checks passed and all 15 script paths verified`).
- Result — PASS
- Related finding, limitation or reason a check could not run — Static syntax/path verification only; browser playtest, physical 2 GB GPU benchmark (`AC-09`), real facade photos, and field GPS/DEM surveys remain for Owner / later tasks.


- V-026 | 2026-12-15T02:37:00+05:30 | Gemini | P-009 | D-007 (Solo)
- Tested revision or snapshot and environment — `index.html`, `cockpit.js`, `models.js`, `street.js`, `settings.js`, `play.js`. Windows PowerShell 5.1, Node.js.
- Command or numbered steps, inputs and prerequisites — Ran `node --check` on all 12 JS/CJS files and verified all 15 `<script src>` paths in `index.html`.
- Expected result — Zero syntax errors and zero broken asset references.
- Actual result, exit code if applicable and sanitized evidence — Exit 0 (`All 12 JS/CJS syntax checks passed and all 15 script paths verified`).
- Result — PASS
- Related finding, limitation or reason a check could not run — Static syntax/path verification only; browser WebGL2 playtest awaits Owner.
