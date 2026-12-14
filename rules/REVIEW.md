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
- Fix reference, retest ID and verifier or owner decision ID — Pending

- Finding ID F-002 | R-001 | Medium | AC-01, AC-02
- Location and reproduction steps — `PROJECT.md` ("Map production and evidence" §3) and `TASKS.md` (T-005).
- Expected and actual behavior — Expected: explicit projected CRS (e.g., UTM Zone 43N / EPSG:32643) and double-precision/local-origin-shift requirement to prevent 32-bit float jitter across ~21 km Parikrama distances. Actual: mentions "recorded projected CRS, origin" without precision/origin-shift requirements.
- Suggested correction — Specify local origin shifting and double-precision GIS import before engine conversion in `PROJECT.md` §3 and T-005.
- Status — OPEN
- Fix reference, retest ID and verifier or owner decision ID — Pending

- Finding ID F-003 | R-001 | Medium | AC-01, AC-02, AC-03
- Location and reproduction steps — `PROJECT.md` ("Geographic coverage", "Map production and evidence" §1-2) and `TASKS.md` (T-003, T-012).
- Expected and actual behavior — Expected: clear separation between town core and Parikrama extensions beyond town limits, plus an explicit on-site GPS/photo acquisition plan where OSM is incomplete or shifted. Actual: Parikrama is listed as a "Proposed extension" in `PROJECT.md` yet mandatory in T-012 before T-013/T-016, and no field-survey logistics/fallback exist for unmapped narrow bazaar lanes.
- Suggested correction — Confirm Parikrama inclusion in D-002/T-002 and add a field-survey acquisition & fallback protocol to `PROJECT.md` / T-003.
- Status — OPEN
- Fix reference, retest ID and verifier or owner decision ID — Pending

- Finding ID F-004 | R-001 | High | AC-04, AC-09
- Location and reproduction steps — `PROJECT.md` ("Map production and evidence" §6, "Acceptance criteria" AC-04, AC-09).
- Expected and actual behavior — Expected: defined visual realism baseline (art-direction target, PBR/texel-density standard, lighting/water/sky requirements) to balance AC-04 against AC-09 (1080p <= 33.3 ms). Actual: §6 lists scene elements (facades, wiring, signs, water edges) with no rendering, material, or lighting quality baseline.
- Suggested correction — Add a visual realism & rendering baseline section to `PROJECT.md` and tie it to engine/hardware selection in T-004.
- Status — OPEN
- Fix reference, retest ID and verifier or owner decision ID — Pending

- Finding ID F-005 | R-001 | Medium | AC-04, AC-07
- Location and reproduction steps — `PROJECT.md` ("Map production and evidence" §2, §6; "Proposed gameplay and presentation").
- Expected and actual behavior — Expected: explicit policy for real shop/business signage (trademarks, phone numbers, religious site names), water/ghat shaders, and time-of-day/weather scope. Actual: requires "Hindi signage" and "remove identifiable faces and plates from shared references" without clarifying in-game shop/brand treatment or weather/sky scope beyond daylight and evening presets.
- Suggested correction — Document signage/brand anonymization rules and confirm lighting/weather scope in `PROJECT.md` and `DECISIONS.md`.
- Status — OPEN
- Fix reference, retest ID and verifier or owner decision ID — Pending

- Finding ID F-006 | R-001 | High | AC-01, AC-04, AC-09
- Location and reproduction steps — `PROJECT.md` ("Map production and evidence" §6) and `TASKS.md` (T-009, T-011, T-012).
- Expected and actual behavior — Expected: a feasible 1:1 asset-production strategy (hero landmarks vs. parametric/kitbashed secondary facades) and VRAM/storage budget. Actual: §6 requires modeling distinctive facades individually across the entire town and Parikrama circuits, which is a severe bottleneck for a small/agent team without tiering rules.
- Suggested correction — Define asset tiering (Tier 1 hero landmarks, Tier 2 street-specific facades, Tier 3 procedural/modular background) in `PROJECT.md` §6 and T-004/T-009.
- Status — OPEN
- Fix reference, retest ID and verifier or owner decision ID — Pending

- Finding ID F-007 | R-001 | Medium | AC-07, AC-09
- Location and reproduction steps — `PROJECT.md` ("Proposed gameplay and presentation", AC-07) and `TASKS.md` (T-013).
- Expected and actual behavior — Expected: traffic/crowd AI rules for narrow mixed-use Indian bazaar lanes (yield, despawn/recovery, density caps) to prevent deadlocks and CPU spikes. Actual: AC-07 tests for "No persistent deadlocks, vehicles on steps", but requirements do not specify crowd/traffic behavior or density limits in narrow lanes.
- Suggested correction — Add narrow-lane traffic/crowd yield and density-cap requirements to `PROJECT.md` and T-013.
- Status — OPEN
- Fix reference, retest ID and verifier or owner decision ID — Pending

- Finding ID F-008 | R-001 | Low | AC-00, AC-01
- Location and reproduction steps — `TASKS.md` (T-011, T-012).
- Expected and actual behavior — Expected: explicit per-sector completion gate/list before T-013. Actual: T-011 is a single row covering the entire town sector-by-sector without defining how sector count/exits from T-002 gate entry into T-013.
- Suggested correction — Clarify in T-011 that T-002 defines the numbered sector list and all sectors must pass AC-01..AC-04 before T-013/T-016.
- Status — OPEN
- Fix reference, retest ID and verifier or owner decision ID — Pending

- Finding ID F-009 | R-001 | High | AC-05, AC-08, AC-10
- Location and reproduction steps — `PROJECT.md` ("Proposed gameplay and presentation", "Delivery and verification").
- Expected and actual behavior — Expected: requirements for non-combat vehicle/pedestrian collision physics, surface-aware audio/localization scope, graphics/accessibility presets, and save schema/clean-install behavior. Actual: these areas are omitted or only hinted at (e.g., "separate volume controls", "respectful exploration", "clean offline install").
- Suggested correction — Add concise requirements for vehicle/pedestrian collision rules, audio/localization scope, graphics quality presets, and save/packaging specs in `PROJECT.md`.
- Status — OPEN
- Fix reference, retest ID and verifier or owner decision ID — Pending
