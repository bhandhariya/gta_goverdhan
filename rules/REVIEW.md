# Review findings

Review the actual deliverable against [project criteria](PROJECT.md). Check regressions and edge cases. Record a review summary even if no problems were found. Reference [test evidence](TESTING.md).

## Review template

- Review ID R-___ | timestamp | reviewer | task | revision
- Scope inspected and checks performed —
- Verdict — PASS / CHANGES_REQUESTED / BLOCKED
- Finding IDs, limitations and untested areas —

## Finding template

- Finding ID F-___ | review ID | severity | affected criterion
- Location and reproduction steps —
- Expected and actual behavior —
- Suggested correction —
- Status — OPEN / FIXED_PENDING_RETEST / VERIFIED / ACCEPTED_RISK
- Fix reference, retest ID and verifier or owner decision ID —

Critical issues risk data loss or severe harm. High issues break a required outcome. Medium issues impair use. Low issues are minor. Critical, high and unmet acceptance criteria block completion. Record any owner-approved scope change in DECISIONS.md. Keep the original finding when adding follow-up results.

## Reviews and follow-ups

- Review ID R-001 | 2026-12-15T00:19:00+05:30 | Gemini | T-001 | Documentation v0.1
- Scope inspected and checks performed — Reviewed `PROJECT.md` (v0.1), `TASKS.md` (T-001..T-016), `DECISIONS.md` (D-001), and `TESTING.md` (V-001) against D-001 and AC-00..AC-10, focusing on 1:1 map accuracy, visual realism, technical feasibility, and missing requirements.
- Verdict — CHANGES_REQUESTED
- Finding IDs, limitations and untested areas — F-001 through F-009 (4 High, 4 Medium, 1 Low). Document review only; no map data, engine build, or field survey exists yet. Handing off to Grok for independent verification of T-001 / AC-00 and findings before Codex finalization.

- Finding ID F-001 | R-001 | High | AC-02, AC-03
- Location and reproduction steps — `PROJECT.md` ("Map production and evidence" §3, "Acceptance criteria" AC-02).
- Expected and actual behavior — Expected: both horizontal and vertical (elevation) accuracy tolerances plus a defined DEM/spot-height source suitable for ghat steps, Kund waterlines, and the Giriraj ridge. Actual: AC-02 only specifies horizontal error (median <= 3 m, max <= 8 m) and coordinate round-trip (<= 0.1 m), with no vertical tolerance or elevation source standard.
- Suggested correction — Add vertical accuracy tolerances to AC-02 (e.g., relative step/curb/slope fidelity and ridge/ghat elevation tolerance) and require an elevation reference plan in T-003/T-005.
- Status — OPEN
- Fix reference, retest ID and verifier or owner decision ID — V-005, R-002, Grok, 2026-12-15T00:29:35.5604251+05:30. v0.2 names relative heights, an elevation datum and actual bridge levels, and still has no vertical tolerance or DEM/spot-height source. Remains OPEN. Tolerance needs an owner decision. Measuring it needs field elevations.

- Finding ID F-002 | R-001 | Medium | AC-01, AC-02
- Location and reproduction steps — `PROJECT.md` ("Map production and evidence" §3) and `TASKS.md` (T-005).
- Expected and actual behavior — Expected: explicit projected CRS (e.g., UTM Zone 43N / EPSG:32643) and double-precision/local-origin-shift requirement to prevent 32-bit float jitter across ~21 km Parikrama distances. Actual: mentions "recorded projected CRS, origin" without precision/origin-shift requirements.
- Suggested correction — Specify local origin shifting and double-precision GIS import before engine conversion in `PROJECT.md` §3 and T-005.
- Status — OPEN
- Fix reference, retest ID and verifier or owner decision ID — V-005, R-002, Grok, 2026-12-15T00:29:35.5604251+05:30. v0.2 still says only "recorded projected CRS, origin". No named CRS, double precision, or origin shift. Remains OPEN. This can be specified without field data.

- Finding ID F-003 | R-001 | Medium | AC-01, AC-02, AC-03
- Location and reproduction steps — `PROJECT.md` ("Geographic coverage", "Map production and evidence" §1-2) and `TASKS.md` (T-003, T-012).
- Expected and actual behavior — Expected: clear separation between town core and Parikrama extensions beyond town limits, plus an explicit on-site GPS/photo acquisition plan where OSM is incomplete or shifted. Actual: Parikrama is listed as a "Proposed extension" in `PROJECT.md` yet mandatory in T-012 before T-013/T-016, and no field-survey logistics/fallback exist for unmapped narrow bazaar lanes.
- Suggested correction — Confirm Parikrama inclusion in D-002/T-002 and add a field-survey acquisition & fallback protocol to `PROJECT.md` / T-003.
- Status — OPEN
- Fix reference, retest ID and verifier or owner decision ID — V-005, R-002, Grok, 2026-12-15T00:29:35.5604251+05:30. Parikrama is still a proposed extension. D-002 does not approve it. T-012 remains on the critical path before T-013 through T-016. Collection is listed, and there is still no acquisition or fallback protocol. Remains OPEN. Inclusion needs the owner. Paths need field data.

- Finding ID F-004 | R-001 | High | AC-04, AC-09
- Location and reproduction steps — `PROJECT.md` ("Map production and evidence" §6, "Acceptance criteria" AC-04, AC-09).
- Expected and actual behavior — Expected: defined visual realism baseline (art-direction target, PBR/texel-density standard, lighting/water/sky requirements) to balance AC-04 against AC-09 (1080p <= 33.3 ms). Actual: §6 lists scene elements (facades, wiring, signs, water edges) with no rendering, material, or lighting quality baseline.
- Suggested correction — Add a visual realism & rendering baseline section to `PROJECT.md` and tie it to engine/hardware selection in T-004.
- Status — OPEN
- Fix reference, retest ID and verifier or owner decision ID — V-005, R-002, Grok, 2026-12-15T00:29:35.5604251+05:30. v0.2 adds a 1080p Medium / ray-tracing-off budget and daylight plus evening lighting. It still has no material, texel-density, water, or sky baseline. Remains OPEN. The budget numbers are proposals under D-002, not a measured result.

- Finding ID F-005 | R-001 | Medium | AC-04, AC-07
- Location and reproduction steps — `PROJECT.md` ("Map production and evidence" §2, §6; "Proposed gameplay and presentation").
- Expected and actual behavior — Expected: explicit policy for real shop/business signage (trademarks, phone numbers, religious site names), water/ghat shaders, and time-of-day/weather scope. Actual: requires "Hindi signage" and "remove identifiable faces and plates from shared references" without clarifying in-game shop/brand treatment or weather/sky scope beyond daylight and evening presets.
- Suggested correction — Document signage/brand anonymization rules and confirm lighting/weather scope in `PROJECT.md` and `DECISIONS.md`.
- Status — OPEN
- Fix reference, retest ID and verifier or owner decision ID — V-005, R-002, Grok, 2026-12-15T00:29:35.5604251+05:30. Hindi signage is required. Faces and plates are removed from references. Shop names, trademarks, phone numbers, religious names, and weather remain undefined. Remains OPEN. Needs an owner decision, not a benchmark.

- Finding ID F-006 | R-001 | High | AC-01, AC-04, AC-09
- Location and reproduction steps — `PROJECT.md` ("Map production and evidence" §6) and `TASKS.md` (T-009, T-011, T-012).
- Expected and actual behavior — Expected: a feasible 1:1 asset-production strategy (hero landmarks vs. parametric/kitbashed secondary facades) and VRAM/storage budget. Actual: §6 requires modeling distinctive facades individually across the entire town and Parikrama circuits, which is a severe bottleneck for a small/agent team without tiering rules.
- Suggested correction — Define asset tiering (Tier 1 hero landmarks, Tier 2 street-specific facades, Tier 3 procedural/modular background) in `PROJECT.md` §6 and T-004/T-009.
- Status — OPEN
- Fix reference, retest ID and verifier or owner decision ID — V-005, R-002, Grok, 2026-12-15T00:29:35.5604251+05:30. Modular reuse is allowed only where references repeat. There is still no tiering or asset budget. The 5 GB figure is a graphics-memory proposal, not a production plan. Remains OPEN. Facade counts need the later photo inventory.

- Finding ID F-007 | R-001 | Medium | AC-07, AC-09
- Location and reproduction steps — `PROJECT.md` ("Proposed gameplay and presentation", AC-07) and `TASKS.md` (T-013).
- Expected and actual behavior — Expected: traffic/crowd AI rules for narrow mixed-use Indian bazaar lanes (yield, despawn/recovery, density caps) to prevent deadlocks and CPU spikes. Actual: AC-07 tests for "No persistent deadlocks, vehicles on steps", but requirements do not specify crowd/traffic behavior or density limits in narrow lanes.
- Suggested correction — Add narrow-lane traffic/crowd yield and density-cap requirements to `PROJECT.md` and T-013.
- Status — OPEN
- Fix reference, retest ID and verifier or owner decision ID — V-005, R-002, Grok, 2026-12-15T00:29:35.5604251+05:30. v0.2 names left-side traffic, barriers, crowds, and pedestrian zones. It still has no yield, recovery, or density cap. AC-07 is only an observation test. Remains OPEN. The rules can be written now. The five-minute watches need a build.

- Finding ID F-008 | R-001 | Low | AC-00, AC-01
- Location and reproduction steps — `TASKS.md` (T-011, T-012).
- Expected and actual behavior — Expected: explicit per-sector completion gate/list before T-013. Actual: T-011 is a single row covering the entire town sector-by-sector without defining how sector count/exits from T-002 gate entry into T-013.
- Suggested correction — Clarify in T-011 that T-002 defines the numbered sector list and all sectors must pass AC-01..AC-04 before T-013/T-016.
- Status — OPEN
- Fix reference, retest ID and verifier or owner decision ID — V-005, R-002, Grok, 2026-12-15T00:29:35.5604251+05:30. T-011 repeats checks per block, and milestone 3 tracks sectors in the register. T-002 still does not have to publish a numbered sector list, and no gate requires every sector to pass AC-01 through AC-04 before T-013. Remains OPEN.

- Finding ID F-009 | R-001 | High | AC-05, AC-08, AC-10
- Location and reproduction steps — `PROJECT.md` ("Proposed gameplay and presentation", "Delivery and verification").
- Expected and actual behavior — Expected: requirements for non-combat vehicle/pedestrian collision physics, surface-aware audio/localization scope, graphics/accessibility presets, and save schema/clean-install behavior. Actual: these areas are omitted or only hinted at (e.g., "separate volume controls", "respectful exploration", "clean offline install").
- Suggested correction — Add concise requirements for vehicle/pedestrian collision rules, audio/localization scope, graphics quality presets, and save/packaging specs in `PROJECT.md`.
- Status — OPEN
- Fix reference, retest ID and verifier or owner decision ID — V-005, R-002, Grok, 2026-12-15T00:29:35.5604251+05:30. Partial. Vehicle-only audio, one volume slider, and the silent non-vehicle list are now specified. Collision rules, including anyone on the tracks, a preset list beyond one Medium target, a save schema, clean-install behavior, and a field-survey protocol are still missing. Remains OPEN.

- Review ID R-002 | 2026-12-15T00:29:35.5604251+05:30 | Grok | T-001 | Documentation v0.2
- Scope inspected and checks performed — Independent read of PROJECT.md v0.2, TASKS.md T-001..T-016, DECISIONS.md D-001..D-003, REVIEW.md R-001, TESTING.md V-001..V-003, CHANGELOG.md C-001..C-003, and H-002..H-004. Parsed both tables in PowerShell: 14 criteria AC-00..AC-13, 16 unique task rows, every criterion on at least one task, and every dependency an earlier task. T-001 has no dependency. Inspected GDO station and tracks, running trains, vehicle-only audio, and the reference PC text. No map extract, photo, GPS track, engine project, or benchmark exists in the workspace. Mapcarta, Railtribe, OSM, and the other cited links were not fetched and are not layout evidence.
- Verdict — CHANGES_REQUESTED
- Finding IDs, limitations and untested areas — F-001..F-009 remain OPEN. New F-010..F-013. AC-00 passes as a planning map (V-004). AC-01..AC-13 are SKIPPED (V-006): the plan describes them, and none can pass without field data, a build, owner judgment, or a reference-PC benchmark. High findings still block READY_FOR_OWNER. 1000/30 = 33.333... ms, so the written 33.3 ms gate matches a 30 FPS frame on paper and was not measured.

- Finding ID F-010 | R-002 | Low | AC-00
- Location and reproduction steps — `TASKS.md` line 7. A blank line sits between the table separator and the T-001 row.
- Expected and actual behavior — Expected: one table whose header covers T-001..T-016. Actual: in CommonMark that blank line ends the header table. The task rows are a second table. A line-based parse still sees 16 rows.
- Suggested correction — Remove the blank line so the roadmap is one table.
- Status — OPEN
- Fix reference, retest ID and verifier or owner decision ID — V-004. Pending Codex.

- Finding ID F-011 | R-002 | Medium | AC-02, AC-11
- Location and reproduction steps — `PROJECT.md` AC-02 and AC-11. `TASKS.md` T-003 next action.
- Expected and actual behavior — Expected: a reserved independent sample for both station ends, each platform edge, each in-scope crossing, and both track exits, and a T-003 action that inventories tracks and platforms. Actual: AC-02 asks for 20 town checkpoints and 5 pilot checkpoints and does not reserve rail points. AC-11 says "pass AC-02 at the station" without a count. T-003's outcome names railway geometry, station photos, and crossings. Its next action says "Inventory roads and facades, reserve independent checkpoints, list missing photos".
- Suggested correction — Set a minimum rail checkpoint quota in AC-02 or AC-11, and make T-003's next action match its outcome.
- Status — OPEN
- Fix reference, retest ID and verifier or owner decision ID — V-006. The quota can be written now. Collecting it needs field photos, permitted imagery, and independent GPS. Do not infer the layout from the station links.

- Finding ID F-012 | R-002 | Medium | AC-13
- Location and reproduction steps — `PROJECT.md` "Reference PC and sound" and AC-13. `DECISIONS.md` D-002.
- Expected and actual behavior — Expected: a measurable away-from-traffic silence case, and an owner decision that train rolling sounds belong in vehicle-only audio. Actual: distance attenuation and one vehicle slider are required. No rolloff or silence distance is defined, so "on foot away from vehicles" has no threshold. D-002 approves vehicle-only audio and calls train sound inclusion a Codex proposal. The plan already treats trains as vehicles and AC-13 listens at GDO during arrival and departure. Music, voices, footsteps, ambient loops, station announcements, crossing bells, and UI sounds are explicitly silent. That exclusion matches the approved phase and is not a defect.
- Suggested correction — Define the distance at which vehicle audio must be inaudible. Record an owner decision before train rolling sounds are treated as approved.
- Status — OPEN
- Fix reference, retest ID and verifier or owner decision ID — V-006. No audio build exists. Hearing tests stay skipped.

- Finding ID F-013 | R-002 | Medium | AC-09
- Location and reproduction steps — `PROJECT.md` reference PC paragraph and AC-09. `DECISIONS.md` D-002.
- Expected and actual behavior — Expected: performance numbers marked pending until the owner approves them, plus a numeric free-space check. Actual: the introduction and D-002 call the thresholds proposals. AC-09 still states 95th percentile frame time ≤33.3 ms as the pass condition. The hardware paragraph sets a 5 GB dedicated graphics-memory target. "Check free space" has no number. 466 GB is the drive size, not a budget. The reference machine was not profiled in this session. The workspace has no frame-time log.
- Suggested correction — Label the AC-09 numbers as pending owner approval and add a minimum free-space gate before imports or tool installs. Keep map dimensions fixed when detail is reduced.
- Status — OPEN
- Fix reference, retest ID and verifier or owner decision ID — V-006. Benchmarks on the stated PC are required before AC-09 can pass. They were not run.

## T-001 remediation | v0.3 | 2026-12-15T00:34:16.5963240+05:30 | Codex | C-005

Latest planning status below supersedes prior status for the listed specification changes only. Preserve R-001 and R-002 as review history.

- FIXED_PENDING_RETEST — F-002 double precision and sector rebasing, F-004 material and lighting baseline, F-006 tier estimates, F-007 lane limits and recovery, F-008 numbered sector gates, F-009 survey, collision, localization, presets, saves and install checks, F-010 contiguous roadmap, F-011 six rail checkpoints and revised T-003.
- OPEN — F-001 elevation proposals, F-003 optional loop inclusion, F-005 signage and weather, F-012 train sound and F-013 performance figures await owner decisions under D-004. Dependency bypass, 100 m silence and storage preflight are written for retest.
- V-007 checks document structure only. Gemini to reassess all thirteen findings, then Grok to verify independently.
- v0.4 D-005 | F-003 deferred scope FIXED_PENDING_RETEST. F-005 and F-013 partially addressed by real names and 2 GB target. Remaining proposals need review.

- Review ID R-003 | 2026-12-15T00:41:00+05:30 | Gemini | T-001 | Documentation v0.4
- Scope inspected and checks performed — Re-reviewed `PROJECT.md` (v0.4), `TASKS.md` (T-001..T-016), `DECISIONS.md` (D-001..D-005), `REVIEW.md` (R-001, R-002, v0.3/v0.4 remediation), `TESTING.md` (V-004..V-008), and `COMMUNICATION.md` (H-005..H-007) against F-001 through F-013. Verified real place names, deferred Parikrama preserving in-town roads (`T-013` depends on `T-011`), 2 GB VRAM target with 6 GB development PC, and unapproved status of `720p Low`, `30 FPS`, `33.3 ms`, vertical tolerances, commercial branding, clear weather, and train rolling sound. Documents only; no survey, engine choice, or code.
- Verdict — CHANGES_REQUESTED
- Finding IDs, limitations and untested areas — Specification gaps in F-002, F-003, F-004, F-006, F-007, F-008, F-009, F-010, and F-011 are addressed in v0.4 text (`FIXED_PENDING_RETEST` by Grok). F-001 (vertical tolerances), F-005 (commercial branding and clear weather), F-012 (train rolling sound), and F-013 (`720p Low`, `30 FPS`, `<= 33.3 ms`) remain `OPEN` pending owner approval under D-004/D-005 (with their non-numeric/structural parts fixed in text). All runtime, field-survey, and benchmark checks remain untested until later tasks.

- Finding re-review R-003 | 2026-12-15T00:41:00+05:30 | Gemini | v0.4
  - F-001 — Spec text fixed (elevation model, spot heights, datum, proposed tolerances in `PROJECT.md` §"Survey and sector checks" and AC-02); numeric vertical tolerances remain `OPEN` pending owner approval under D-004/D-005.
  - F-002 — `FIXED_PENDING_RETEST`. `EPSG:32643`, double precision, fixed origin, sector offsets, and seam rebasing/round-trip tests are specified in `PROJECT.md` and `T-005`.
  - F-003 — `FIXED_PENDING_RETEST`. Both Parikrama circuits are deferred per D-005 while explicitly preserving all in-town roads/landmarks; `T-013` depends on `T-011` (not `T-012`); `T-003` defines the public shot-list and reshoot/unverified fallback protocol.
  - F-004 — `FIXED_PENDING_RETEST`. PBR baseline, texel densities (512/256/128 px/m), day/evening lighting comparison, and `T-004` comparison are specified.
  - F-005 — Partial: real locally verified place names are approved per D-005 and specified in `PROJECT.md` and AC-04 (`FIXED_PENDING_RETEST`); commercial branding substitution and clear-weather-only scope remain `OPEN` pending owner decision.
  - F-006 — `FIXED_PENDING_RETEST`. Tiers 1–3 and the `T-009` pre-expansion asset-count and memory-budgeting gate are specified.
  - F-007 — `FIXED_PENDING_RETEST`. Single-width lane admission, pedestrian yield, 2-vehicle queue cap, 1 per 2 m² pedestrian cap, and 10 s deadlock recovery are specified.
  - F-008 — `FIXED_PENDING_RETEST`. `T-002` publishes numbered sectors `S-001` onward and `T-013`/`T-016` require all included sectors to pass `AC-01`..`AC-04` (and `AC-11` for rail sectors).
  - F-009 — `FIXED_PENDING_RETEST`. Non-injury obstacle/track collision rules, Low/Med/High presets, Hindi/English localization with scalable text, atomic versioned saves with backup recovery, and clean offline install checks are specified.
  - F-010 — `FIXED_PENDING_RETEST`. `TASKS.md` is a single contiguous 16-row table.
  - F-011 — `FIXED_PENDING_RETEST`. `AC-02` reserves six distinct rail checkpoints and `T-003` next action matches its railway/station outcome.
  - F-012 — Partial: 100 m emitter fade-to-zero distance is specified (`FIXED_PENDING_RETEST`); train rolling sound inclusion remains `OPEN` (defaults off, pending owner approval).
  - F-013 — Partial: physical 2 GB GPU target (with 6 GB PC for development) and pre-install/import `peak + 20 GB` storage reserve are specified (`FIXED_PENDING_RETEST`); `720p Low`, `30 FPS`, and `<= 33.3 ms` remain `OPEN` (explicitly marked pending owner approval).

- Review ID R-004 | 2026-12-15T00:44:00.2962620+05:30 | Grok | T-001 | Documentation v0.4
- Scope inspected and checks performed — Independent read of PROJECT.md v0.4, TASKS.md, DECISIONS.md D-001..D-005, R-003, and V-008..V-009. PowerShell counted 14 criteria and 16 contiguous task rows, checked earlier dependencies, and checked T-013's dependency cell. Phrase search confirmed the D-005 clauses and the pending proposals. Workspace contains only the nine rules files. No survey, engine choice, or code.
- Verdict — CHANGES_REQUESTED
- Finding IDs, limitations and untested areas — Plan text for F-002, F-003, F-004, F-006, F-007, F-008, F-009, F-010, and F-011 is VERIFIED. F-001, F-005, F-012, and F-013 stay OPEN until the owner decides the items named below. AC-00 passes (V-010). AC-01..AC-13 stay SKIPPED (V-012). PROJECT.md line 9 still calls the following thresholds proposals even though D-005 approved place names, Parikrama deferral, and the 2 GB target. The body and D-005 control. That sentence is a limitation, not a new finding. The six rail checkpoints do not include every crossing. AC-11 still requires those crossings in the inventory.

- Verification R-004 | 2026-12-15T00:44:00.2962620+05:30 | Grok | v0.4
  - F-001 — OPEN. A licensed elevation model, spot heights, vertical datum, and proposed limits are written: ridge 2 m, ghat landing 0.25 m, step or curb 0.03 m, grade 1 percentage point. AC-02 says to test them after approval. D-005 leaves elevation thresholds undecided. The numbers are not approved.
  - F-002 — VERIFIED. EPSG:32643, double precision, a fixed origin, sector offsets, and seam rebasing are in the survey section and in T-005.
  - F-003 — VERIFIED. D-005 defers both Parikrama circuits. The plan keeps all in-town roads and landmarks where routes overlap. T-012 does not gate this release. T-013 depends on T-011. The shot list, second-source fallback, and sector block are specified.
  - F-004 — VERIFIED. Physically based materials, 512/256/128 texture pixels per metre, and day/evening comparisons of sky, shadows, water, shore, and signs are specified. T-004 compares engines to that baseline.
  - F-005 — OPEN. Real, locally verified place names are approved in D-005 and required on signs, maps, and search. That portion checks out. Commercial branding remains proposed, with fictional shop branding until cleared. Clear weather without rain or fog is only proposed. D-005 leaves commercial branding and weather undecided.
  - F-006 — VERIFIED. Tiers 1–3 are defined. T-009 counts assets and estimates memory before town expansion, and it keeps map scale if detail is cut.
  - F-007 — VERIFIED. One motor vehicle on a single-width lane, pedestrian yield, two queued vehicles, one pedestrian per 2 m², and a 10-second recovery are specified. AC-07 includes those checks.
  - F-008 — VERIFIED. T-002 publishes sectors S-001 onward. T-013 and T-016 require every included sector to pass AC-01..AC-04, and rail sectors to pass AC-11.
  - F-009 — VERIFIED. Track and vehicle collision recovery, Low/Medium/High presets, Hindi and English text, atomic saves with backup, and clean-install checks are specified, as is the public shot-list protocol.
  - F-010 — VERIFIED. The task header separator is line 6 and T-001 is line 7. One contiguous 16-row table.
  - F-011 — VERIFIED. AC-02 reserves six rail checkpoints: both exits, both station ends, and two platform-edge points, inside the town sample. T-003's next action registers tracks, station views, crossings, and those six points.
  - F-012 — OPEN. Emitters fade to zero at 100 m, and AC-13 samples 10 m, 99 m, 100 m, and 120 m. That cutoff checks out. Train rolling sound defaults off and is pending owner approval. D-002 and D-005 do not approve it.
  - F-013 — OPEN. D-005's 2 GB GPU target, the 6 GB PC for development, and the peak-plus-20 GB free-space reserve are in the plan. PROJECT.md no longer states a 5 GB target. D-005 mentions 5 GB only as the replaced proposal. 720p Low, 30 FPS, and the ≤33.3 ms gate are still labeled pending. 1000/30 = 33.333... ms, so the written gate matches a 30 FPS frame on paper. It was not measured.

## T-001 v0.5 | Codex | 2026-12-15T00:51:56.0458780+05:30 | C-009

D-006 resolves the owner prerequisite from R-004. Latest status for F-001 (AC-02 vertical limits), F-005 (AC-04 names, temporary labels, shop branding and clear weather), F-012 (AC-13 rolling sound) and F-013 (AC-09 benchmark targets) is FIXED_PENDING_RETEST. Gemini to review changed text and Grok to verify. Prior verification stands for unchanged provisions. Field and runtime evidence remains outstanding.


- Review ID R-005 | 2026-12-15T00:55:00+05:30 | Gemini | T-001 | Documentation v0.5
- Scope inspected and checks performed — Re-reviewed F-001, F-005, F-012, and F-013 in `PROJECT.md` (v0.5), `TASKS.md` (T-001..T-016), `DECISIONS.md` (D-005, D-006), `REVIEW.md` (R-004 and v0.5 follow-up), `TESTING.md` (V-013), and `COMMUNICATION.md` (H-011). Checked vertical limits, real place and building names with temporary label tracking, fictional shop branding until cleared, clear weather, train rolling audio on by default, 720p Low / 30 FPS / p95 <=33.3 ms on physical 2 GB GPU, and deferred Parikrama (`T-013` depends on `T-011`). Documents only; no runtime, survey, or benchmark claims.
- Verdict — PASS
- Finding IDs, limitations and untested areas — F-001, F-005, F-012, and F-013 are `FIXED_PENDING_RETEST` in Documentation v0.5 against D-006; F-002, F-003, F-004, F-006, F-007, F-008, F-009, F-010, and F-011 remain `VERIFIED` per R-004. Field data, map geometry, engine selection, audio playback, and 2 GB GPU benchmarks remain untested until T-002..T-016.

- Finding re-review R-005 | 2026-12-15T00:55:00+05:30 | Gemini | v0.5
  - F-001 — `FIXED_PENDING_RETEST`. D-006 vertical limits (ridge 2 m, ghat landing 0.25 m, relative step or curb rise 0.03 m, grade 1 percentage point) are approved in `DECISIONS.md` and applied in `PROJECT.md` §"Survey and sector checks", `AC-02`, and `T-005`.
  - F-005 — `FIXED_PENDING_RETEST`. D-006 approves verified real building names (with temporary prototype labels tracked by building ID and replaced before final sign-off), fictional shop branding until cleared, and clear weather only (`PROJECT.md` §"Visual and production baseline", `AC-04`, `T-009`, `T-013`, `AGENTS.md`).
  - F-012 — `FIXED_PENDING_RETEST`. D-006 approves train rolling sound on by default under vehicle audio following the vehicle slider, fading to zero at 100 m (`PROJECT.md` §"Reference PC and sound", `AC-13`, `T-013`).
  - F-013 — `FIXED_PENDING_RETEST`. D-006 approves 720p Low, 30 FPS average or better, and p95 <=33.3 ms on physical 2 GB VRAM hardware (with the 6 GB PC for development), and `AC-09` / `T-015` reflect these targets without stale pending wording.
- P-001 | D-007 — Owner deferred review. See README.md for limitations. No findings closed.
