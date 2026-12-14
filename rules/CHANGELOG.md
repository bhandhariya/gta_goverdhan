# Change history

Append one entry per meaningful change set, starting at C-001. Describe what changed for users or maintainers. Keep test details in [Testing](TESTING.md) and discussion in [Communication](COMMUNICATION.md).

## Entry template

- C-___ | timestamp | agent | task | version or snapshot
- Category — Added / Changed / Fixed / Removed / Documentation
- Summary and reason —
- Affected files or deliverables —
- Compatibility, migration or rollback notes if relevant —
- Related test, review and decision IDs —

Record reversals as new entries. Distinguish workspace changes from releases.

## Entries

- C-001 | 2026-12-15T00:15:50.6283170+05:30 | Codex | T-001 | Documentation v0.1 — Populated PROJECT.md and TASKS.md with Govardhan geography, proposed gameplay, measurable checks and phased delivery. D-001, V-001. No game assets or code.
- C-002 | 2026-12-15T00:23:31.5252393+05:30 | Codex | T-001 v0.2 | Documentation — PROJECT.md and TASKS.md updated for D-002. V-002. Gemini reviewed v0.1 only.
- C-003 | 2026-12-15T00:25:19.3285756+05:30 | Codex | Documentation — Added mandatory next-agent prompts to AGENTS.md and COMMUNICATION.md. D-003, V-003, H-004.
- C-004 | 2026-12-15T00:29:35.5604251+05:30 | Grok | T-001 | Documentation v0.2 verification
- Category — Documentation
- Summary and reason — Independent plan verification of v0.2. No requirements text was changed. AC-00 passes as a map. F-001..F-009 stay open. F-010..F-013 record the table break, rail checkpoint quota, train-audio measurability, and unapproved performance targets.
- Affected files or deliverables — `rules/REVIEW.md`, `rules/TESTING.md`, `rules/TASKS.md`, `rules/COMMUNICATION.md`, `rules/STATUS.md`, `rules/CHANGELOG.md`
- Compatibility, migration or rollback notes if relevant — PROJECT.md remains v0.2. Rollback is removal of R-002, F-010..F-013, and V-004..V-006.
- Related test, review and decision IDs — V-004, V-005, V-006, R-002, D-001, D-002, H-005
- C-005 | 2026-12-15T00:34:16.5963240+05:30 | Codex | T-001 v0.3 | Documentation — Revised PROJECT.md and TASKS.md following R-002. See REVIEW.md remediation, D-004, V-007 and H-006. No implementation or survey.
- C-006 | 2026-12-15T00:38:28.1894889+05:30 | Codex | T-001 v0.4 | Updated PROJECT.md and TASKS.md for D-005. V-008, H-007.
- C-007 | 2026-12-15T00:41:00+05:30 | Gemini | T-001 | Documentation v0.4 review
- Category — Documentation
- Summary and reason — Re-reviewed F-001..F-013 against Documentation v0.4 (`R-003`, `V-009`), verified D-005 alignment and pending-proposal boundaries, updated `T-001` to `VERIFYING`, and handed off to Grok (`H-008`). No changes to `PROJECT.md` or code.
- Affected files or deliverables — `rules/REVIEW.md`, `rules/TESTING.md`, `rules/TASKS.md`, `rules/CHANGELOG.md`, `rules/COMMUNICATION.md`, `rules/STATUS.md`
- Compatibility, migration or rollback notes if relevant — Documentation-only review; rollback by removing `R-003`, `V-009`, `C-007`, `H-008` and restoring `T-001` / `STATUS.md`.
- Related test, review and decision IDs — R-003, V-009, D-001..D-005, H-008
- C-008 | 2026-12-15T00:44:00.2962620+05:30 | Grok | T-001 | Documentation v0.4 verification
- Category — Documentation
- Summary and reason — Independent retest of v0.4. Plan text for nine findings is verified. Vertical tolerances, commercial branding, clear weather, train rolling sounds, 720p Low, 30 FPS, and the 33.3 ms gate stay unapproved. No requirements text was changed.
- Affected files or deliverables — `rules/REVIEW.md`, `rules/TESTING.md`, `rules/TASKS.md`, `rules/CHANGELOG.md`, `rules/COMMUNICATION.md`, `rules/STATUS.md`
- Compatibility, migration or rollback notes if relevant — PROJECT.md remains v0.4. Rollback is removal of R-004, V-010..V-012, C-008, and H-009.
- Related test, review and decision IDs — V-010, V-011, V-012, R-004, D-005, H-009

- C-009 | 2026-12-15T00:52:15.7282575+05:30 | Codex | T-001 v0.5 | Documentation — Updated all nine rules files for D-006 and H-011. Added reusable decision guidance, revised requirements and tasks, recorded V-013 and queued four findings for re-review. No build changes.


- C-010 | 2026-12-15T00:55:00+05:30 | Gemini | T-001 | Documentation v0.5 review
- Category — Documentation
- Summary and reason — Re-reviewed F-001, F-005, F-012, and F-013 on Documentation v0.5 against D-006 (`R-005`, `V-014`), marked all four `FIXED_PENDING_RETEST`, updated `T-001` to `VERIFYING`, and handed off to Grok (`H-012`). No changes to `PROJECT.md` or code.
- Affected files or deliverables — `rules/REVIEW.md`, `rules/TESTING.md`, `rules/TASKS.md`, `rules/CHANGELOG.md`, `rules/COMMUNICATION.md`, `rules/STATUS.md`
- Compatibility, migration or rollback notes if relevant — Documentation-only review; rollback by removing `R-005`, `V-014`, `C-010`, `H-012` and restoring `T-001` / `STATUS.md`.
- Related test, review and decision IDs — R-005, V-014, D-005, D-006, H-012
- C-011 | 2026-12-15T01:03:07.3034866+05:30 | Codex | P-001 — Offline Three.js demo, OSM data, streetscape, bike, vehicle sound synthesis, moving train and map. V-015, D-007.


- C-012 | 2026-12-15T01:09:00+05:30 | Gemini | P-001 | Realistic graphics & Daan Ghati Mandir upgrade
- Category — Changed
- Summary and reason — Upgraded `play.js` with PBR `MeshStandardMaterial`, procedural tileable textures (asphalt, cobble, sandstone, plaster, ground, water), sky dome shader, ACES Filmic tone mapping, and dynamic soft shadows. Replaced placeholder Daan Ghati boxes with 1:1 OSM footprint (`673308052`), Torana gate, Shikhara, Giriraj Shila sanctum, Harideva Mandir (`335565194`), Water Tower (`6305407770`), multi-story bazaar shops, and overhead electric poles/wires along `MDR143W`.
- Affected files or deliverables — `data/prepare.cjs`, `data/map.js`, `play.js`, `rules/TESTING.md`, `rules/CHANGELOG.md`, `rules/TASKS.md`, `rules/COMMUNICATION.md`, `rules/STATUS.md`
- Compatibility, migration or rollback notes if relevant — Keeps all P-001 controls, 3 checkpoints, and ODbL attribution intact; procedural textures require no extra files or network fetches.
- Related test, review and decision IDs — D-007, V-016, H-014
- C-013 | 2026-12-15T01:14:28.6953287+05:30 | Codex | P-001 | play.js, view1.jpg to view3.jpg — Fixed camera clearance, sky tracking and reversed gate edge. Updated arches, water, ghats, train, station signs and avatar. V-017.
- C-014 | 2026-12-15T01:23:48.4559836+05:30 | Codex | P-002 Street Drive — street.js, play.js, index.html, README, screenshots. Drivable car, lane traffic, pedestrians, Hindi interactions, horn and checkpoint delivery with cash.
- C-015 | 2026-12-15T01:31:30.5815360+05:30 | Codex | P-002 — models.js, street.js, play.js and index.html. Profiled car meshes, glass and rims, pedestrian gait, bazaar details, world-scale asphalt, curb gaps, camera zoom and photo mode. V-019.
- C-016 | 2026-12-15T01:42:18.6579797+05:30 | Codex | P-003 — Added impact.js, data/surfaces.js and sources. Updated play.js, street.js, index.html, README and test records. V-020.
- C-017 | 2026-12-15T01:50:34.3541018+05:30 | Codex | P-004 | crash.js, models.js, street.js, impact.js, play.js, index.html and README. Breakaway bumpers, glass shards, rollover, traffic damage, test lane and dashboard boost. V-021.
- C-018 | 2026-12-15T01:57:57.6448485+05:30 | Codex | P-005 handling.js, play.js, street.js, index.html, README and replay. Steering, lateral slip, X handbrake, capped tyre trails and smoke, camera, drift score and practice arena.
- C-019 | 2026-12-15T02:05:36.1682395+05:30 | Codex P-006 cockpit.js and driving integration, camera and repair buttons, 300 selected on load, demo and controls.


- C-019 | 2026-12-15T02:22:00+05:30 | Gemini | P-006 | Solo feature & realism upgrade
- Category — Added / Changed
- Summary and reason — Implemented solo upgrades across the prototype: cached `label()` textures for 2 GB VRAM savings, `world.js` Low-quality reflection skip, streetlamps with evening emissive glow, dual overhead wires, rocky Giriraj Parvat ridge with hilltop foliage, Daan Ghati bazaar flower cart, GDO platform benches & signal mast, player car evening headlights + `U` paint switcher, pedestrian horn reaction, 10 bilingual searchable landmarks with turn-by-turn guidance + 4th activity (`Mandir circuit`), harmonic engine audio, `Reset save` button, and `F3` / Settings FPS + `p95` frame-time profiler.
- Affected files or deliverables — `index.html`, `play.js`, `street.js`, `world.js`, `navigation.js`, `settings.js`, `rules/TESTING.md`, `rules/CHANGELOG.md`, `rules/TASKS.md`, `rules/COMMUNICATION.md`, `rules/STATUS.md`
- Compatibility, migration or rollback notes if relevant — Preserves all existing P-001..P-005 controls and `govardhan.drive.v1` save compatibility.
- Related test, review and decision IDs — D-007, V-023, H-021


- C-020 | 2026-12-15T02:27:00+05:30 | Gemini | P-007 | 19-point upgrade & GitHub Pages readiness
- Category — Added / Changed
- Summary and reason — Added `G` driveable vehicle switcher (Sedan / Compact Hatch / E-Rickshaw), `Q`/`Z` turn signals + white reverse lights, spring-damper car suspension (`suspY`/`suspVel`), AI lane-shift overtaking, 3D cockpit mirror & indicator stalk, speed-dependent wind/tyre noise + electric e-rickshaw whine, 3D world-space navigation ribbon, 13 searchable landmarks + `Passenger taxi (+₹300)` job, Manasi Ganga ghat diyas, GDO Foot-Overbridge, expanded temple pilgrim crowd, Photo Mode (`P`) filter & FOV bar, responsive `1280px` HUD layout, and `.nojekyll` for GitHub Pages deployment.
- Affected files or deliverables — `.nojekyll`, `index.html`, `play.js`, `street.js`, `cockpit.js`, `navigation.js`, `settings.js`, `rules/TESTING.md`, `rules/CHANGELOG.md`, `rules/TASKS.md`, `rules/COMMUNICATION.md`, `rules/STATUS.md`
- Compatibility, migration or rollback notes if relevant — All `<script src>` paths are relative; `index.html` runs 100% client-side on GitHub Pages without a build step.
- Related test, review and decision IDs — D-007, V-024, H-022


- C-021 | 2026-12-15T02:33:00+05:30 | Gemini | P-008 | 100-point roadmap Wave 1
- Category — Added / Changed
- Summary and reason — Added Photo Mode (`P`) Sun Angle slider, Vignette toggle, and `Save PNG` capture; `L` High-Beam headlights, `T` Hazard lights, auto-canceling `Q`/`Z` turn signals, `Backspace` nearest-road recovery; respectful roadside Braj cattle and rail-joint clack audio (`< 100 m`); `F1` bilingual Controls cheat-sheet modal; `Export JSON` / `Import JSON` save backup; mobile/coarse-pointer `#touchPad` on-screen controls; and `.github/workflows/pages.yml` for automated GitHub Pages deployment.
- Affected files or deliverables — `.github/workflows/pages.yml`, `index.html`, `play.js`, `street.js`, `settings.js`, `rules/TESTING.md`, `rules/CHANGELOG.md`, `rules/TASKS.md`, `rules/COMMUNICATION.md`, `rules/STATUS.md`
- Compatibility, migration or rollback notes if relevant — Preserves all existing controls and save schema (`govardhan.drive.v1`).
- Related test, review and decision IDs — D-007, V-025, H-023


- C-022 | 2026-12-15T02:37:00+05:30 | Gemini | P-009 | Wave 2 upgrade
- Category — Added / Changed
- Summary and reason — Upgraded `cockpit.js` with 3D A-pillars, side mirrors, wipers, center console/shifter, animated signal stalk, and dashboard warning dots; added custom `hatch()` 3D lofted mesh in `models.js`; added Morning/Noon/Evening lighting selector in `index.html` & `settings.js`; added `P` free-fly Photo Mode (`W/A/S/D/Q/E` + mouse); added multi-street AI vehicles on `network.lanes` tertiary/residential streets and 6 shopkeeper NPCs in `street.js`; and refactored `translateHud()` with sorted regex matching (`HUD_RX`).
- Affected files or deliverables — `index.html`, `cockpit.js`, `models.js`, `street.js`, `settings.js`, `play.js`, `rules/TESTING.md`, `rules/CHANGELOG.md`, `rules/TASKS.md`, `rules/COMMUNICATION.md`, `rules/STATUS.md`
- Compatibility, migration or rollback notes if relevant — Preserves existing `govardhan.drive.v1` saves (`timeOfDay` falls back to `evening` if absent).
- Related test, review and decision IDs — D-007, V-026, H-024
