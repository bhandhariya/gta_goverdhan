# GTA Goverdhan | Project requirements v0.5

Owner — Workspace owner. Working title only. Build an original third-person open-world exploration and driving game set in real Govardhan, Mathura, India. Use original characters, interfaces, vehicles, missions and artwork. The real town determines the layout.

## Player experience

A local player should be able to leave a familiar junction, follow remembered turns without the minimap, recognize the correct entrance and arrive at the expected distance. Preserve real geography even where a shortcut would make a mission easier. Offer free exploration from the first playable build.

Owner priority — reproduce Govardhan's real map and appearance at 1:1 scale. D-001, D-002, D-005 and D-006 define approved scope. Remaining boundaries, features, thresholds and platform choices are proposals. Confirm them in [Decisions](DECISIONS.md). Engine, reference date, timeline, budget and final release name remain open. Default roles follow [AGENTS.md](AGENTS.md).

## Geographic coverage

- First playable area — Daan Ghati public approach through the bazaar to a public Manasi Ganga ghat. Survey both ends, every intermediate turn and adjoining lane entrances before choosing the exact path. Provide a nearby legal driving segment if this walk is pedestrian-only.
- Full target — the entire town within an owner-reviewed polygon, including small public lanes, approach roads to defined exits, markets, water bodies, ghats and the visible Giriraj ridge. Draw the polygon on a dated map and record every boundary crossing. The pilot never substitutes for the full town.
- Deferred to a future release under D-005 — both Badi and Chhoti Parikrama walking circuits. Inventory Aanyor (Annyor), Govind Kund, Poonchhari Ka Lautha, Jatipura, Kusum Sarovar, Radha Kund and Shyam Kund. Verify local spellings, entrances, route variants and coverage beyond town limits. This list is an inventory, not turn directions. Measure actual paths without forcing a nominal distance.
- Keep real lane widths, junction angles, dividers, stairs, shorelines, orientation and relative heights. Separate walkable, drivable, restricted and unknown access. Preserve visible private exteriors without modelling private interiors. Mark exits beyond the playable boundary on the map.

## Map production and evidence

1. Freeze a dated source inventory. Start with [OpenStreetMap data](https://download.geofabrik.de/asia/india.html). Check [attribution and ODbL terms](https://www.openstreetmap.org/copyright) for the intended distribution. Use the [regional study map](https://indiarca.org/wp-content/uploads/2025/04/Urban-India_STC-1.0-Edition.pdf#page=81) and [route guide](https://brajchaurasi.com/parikrama/govardhan-parikrama-marg-guide/) as cross-checks only. These references do not establish street-level accuracy.
2. Collect permitted recent photos, independent GPS tracks, measurements and elevation references. Record source ID, date, location, direction, uncertainty, usage rights and attribution. Remove identifiable faces and plates from shared references. Never copy proprietary map tiles or unlicensed imagery into the game.
3. Store source coordinates in WGS84. Convert to local metres using a recorded projected CRS, origin, axis mapping and elevation datum. Preserve stable feature IDs across terrain, rendered roads, collision, navigation and minimap. One world metre equals one real metre.
4. Maintain a feature register with geometry, names in Hindi and English, access by travel mode, evidence IDs, confidence and last check. Mark each feature verified, estimated, disputed or missing. Track gaps by street and block. Preserve source conflicts for field checks. Never silently invent missing connections.
5. Produce a north-up overlay, a junction comparison table and paired reference/game views. Compare with independent observations excluded from construction. Record worst errors as well as typical errors. Where evidence is too weak to measure a tolerance, mark it unverified.
6. Model distinctive facades individually. Match building heights, rooflines, shop spacing, Hindi signage, paving, overhead wiring, trees, water edges, steps and sightlines from both directions. Use modular assets only where references support repetition. Label temporary scenery in the review build.

## Survey and sector checks

- T-002 publishes numbered polygons S-001 onward with shared edges, required features, rail exits and reference dates. Include the visible ridge in town work. Defer both Parikrama circuits. Preserve all in-town roads and landmarks even where routes overlap. T-012 does not gate this release.
- T-003 prepares a shot list per sector. Assign IDs before capture. Obtain permitted public views in both directions at turns and entrances. Pair timestamped photos with position, heading, camera height, uncertainty and a measured scale reference. Collect from public locations only. Keep raw private metadata out of shared evidence. Reserve independent check points before modelling. If sources disagree or coverage is missing, seek a second dated source or owner reshoot. Mark unresolved features unverified and block the affected sector.
- Use WGS84 geographic input and WGS84 / UTM zone 43N (EPSG:32643) for horizontal metres. Keep projected coordinates in double precision. Record a fixed project origin and sector offsets. Subtract the local origin before conversion to render precision. Rebase at sector transitions, preserving global position. Test round trips on both sides of each seam, including moving trains.
- Use a licensed elevation model for broad relief and independent surveyed spot heights for ghats, curbs, platforms and slopes. Record resolution, vertical datum and conversions. D-006 approved limits for AC-02 — maximum absolute ridge error 2 m, ghat landing error 0.25 m, relative step or curb rise error 0.03 m and grade difference 1 percentage point. Compare like datums only. Coarse terrain data cannot verify individual steps.
- Record AC-01 through AC-04 separately for each sector, including seam checks and local checkpoint errors. Require at least one independent point per sector in addition to satisfying aggregate coverage. Review layouts on both sides of shared edges. T-013 and T-016 require all included sectors to pass and AC-11 for rail sectors.

## Visual and production baseline

Use physically based materials with measured proportions and consistent roughness. Start with 512 texture pixels per metre on landmark details, 256 on street fronts and 128 on background surfaces. Compare the same camera views by day and evening for sky brightness, shadow direction, water reflections, shoreline continuity and sign readability. Use clear weather only for this phase, without dynamic rain or fog (D-006).

- Tier 1 — individually model GDO, landmark entrances and key ghats. Require matched views for each.
- Tier 2 — reproduce each visible street frontage with measured widths, openings and local variations on shared materials.
- Tier 3 — reuse modular background elements while preserving footprints, rooflines and silhouettes.
- T-004 compares candidate rendering features against this baseline. Before expanding, T-009 counts assets by tier and records measured pilot production hours, mesh and texture memory per asset. Multiply by planned counts and peak visible sets to estimate effort and memory. Revise detail or reuse if over budget, preserving map scale.
- D-005 requires real, locally verified place names on signs, maps and search results. Check Hindi spelling and English transliteration against local evidence. Flag disputed names. D-006 requires verified real building names. Temporary labels are allowed during prototyping. Track each by building ID and replace it with the verified name before final sign-off. Use fictional shop branding until cleared. Omit personal names, phone numbers and unlicensed logos. Review sample signs before expanding.

## Gameplay verification details

- On single-width lanes admit one motor vehicle at a time. Yield to pedestrians and existing occupants. Limit queued vehicles to two per entrance and moving pedestrians to one per 2 m² of usable lane area. Suppress excess spawns. After ten seconds without progress outside a planned stop, reroute or back out to a clear passing point. Never move through pedestrians.
- Brake before contact. Stop vehicles at solid obstacles without injury effects. Keep pedestrians off active tracks except at open crossings. If a character or car becomes trapped on a track, recover to the last valid off-track point before train contact. Test blocked exits, opposing traffic and a crossing closure.
- Offer Low, Medium and High presets for shadows, texture resolution and draw distance. Preserve collisions and map geometry. Provide Hindi and English menus, prompts and labels, scalable text and remappable controls. Test missing glyphs and preset switching.
- Save a version, safe position, mission stage, reward IDs and preferences locally. Write atomically, retain a backup and offer recovery after corruption or incompatible versions. On a clean offline install verify packaged dependencies, default settings and a writable user save location. Reinstall without overwriting existing progress.

## Goverdhan railway | Required

Include [Goverdhan station GDO](https://mapcarta.com/36064046) and the [Mathura–Alwar corridor](https://railtribe.in/station/goverdhan-gdo) inside the playable boundary. Extend the polygon to include the station approach and tracks to both map exits. These links identify the location only. Verify the current layout before modelling.

- Compare dated OSM rail lines with permitted imagery and owner photos from public viewpoints. Inventory each track centreline, curve, branch, platform edge, entrance, station facade, bilingual nameboard, approach road and crossing. Record bridges and underpasses at their actual levels. Never infer track count or platform assignments from a single pin.
- Use the same metric alignment for visible rails, train motion and map. Check both station ends, platform edges and every road intersection against independent references under AC-02. Match approach and platform views under AC-04.
- Simulate a passenger train entering, slowing, stopping alongside a verified platform and departing. Run through services where supported by references. Follow curves with each coach, preserve spacing and keep trains continuous across streamed sectors. Use simulated timings. Boarding, train driving and live schedules are deferred.
- At verified level crossings hold road traffic during train passage and resume after clearance. Keep bridges and underpasses independently traversable.

## Reference PC and sound

Windows x64, i5-8400, 32 GB RAM, RTX 3050 6 GB and 466 GB NVMe total. Before each install or import require estimated peak additional storage including temporary files plus 20 GB free reserve on the affected drive. Pause if unknown or insufficient. D-005 targets a GPU with 2 GB total VRAM. The 6 GB PC is for development. D-006 sets 720p Low and 30 FPS. Use ray tracing off, compressed textures and a streaming pool sized below available graphics memory. Test 1080p Medium separately on the development PC. Stream sectors from SSD, instance repeated scenery, use lower detail at distance and limit distant traffic updates. Leave headroom for the desktop, driver and render targets. Profile before increasing density. Reduce shadows, texture detail and distant simulation first, preserving map dimensions.

Vehicle audio only for this phase. Include road engines, tyres, brakes and horns with one vehicle volume slider. Train rolling sound is on by default and follows the vehicle slider (D-006). Fade each emitter to zero at 100 m from the listener, including train rolling sound. Keep music, voices, footsteps, ambient loops, station announcements, crossing bells and UI sounds silent.

## Proposed gameplay and presentation

- Walk, run, rotate a third-person camera, interact, enter and exit an original compact car, steer, brake, reverse and recover to the nearest valid point. Use WASD, mouse, Shift, E, Space, M and Esc with visible prompts and remapping.
- Show a north indicator, player heading, bilingual place search, waypoint and remaining route distance. Recalculate after a missed turn. Offer walking directions when a vehicle cannot reach the entrance. Keep the HUD hideable.
- Add left-side traffic on verified vehicle roads, pedestrians, cycles and e-rickshaws. Respect barriers, crowds and pedestrian zones. Provide daylight and evening lighting.
- First activity — collect a parcel at a market stall, travel on allowed roads, park and finish on foot at a public meeting point. Support cancel, retry, checkpoint recovery and return to free roam. Save position, completed activities and settings locally.
- Prioritize public exteriors and respectful exploration. Multiplayer, monetization, combat, unrelated cities and full building interiors are outside the proposed first release.

## Acceptance criteria

Apply approved targets under D-005 and D-006. Other proposed numerical tolerances still require owner review. Apply geographic checks separately to the pilot and every full-map sector. A pilot pass applies only to its surveyed area.

| ID | Scenario | Pass condition and evidence |
| --- | --- | --- |
| AC-00 | Planning audit | All criteria map to ordered tasks with owners, dependencies and verification steps. |
| AC-01 | Scope and provenance | Approved polygon, reference date, route list, source rights and gap register exist. Every shipped asset has a source record. |
| AC-02 | Scale and location | Coordinate round trip within 0.1 m. At least 20 independent checkpoints across the town and 5 in the pilot. Reserve at least six distinct rail checkpoints within the town sample — both rail exits, both station ends and two platform-edge points. Apply the D-006 vertical limits in Survey and sector checks. Median horizontal error ≤3 m, maximum ≤8 m. Each measured route within 2% of reference length. |
| AC-03 | Network and coverage | Compare all inventoried public junctions, lanes and access tags. Zero missing or invented connections, wrong turns or unresolved required features. Full circuit walks are deferred. |
| AC-04 | Local resemblance | For each key landmark compare approach, entrance and reverse views at matched camera height, heading and field of view. Check real place and building names against the source register. Resolve temporary building labels before final acceptance. Owner confirms silhouettes, street order, signs and sightlines. Record exceptions individually. |
| AC-05 | Movement | Run the collision and recovery scenarios above. Complete pilot walk and drive, reverse, enter and exit 10 times, recover from a stuck state. No clipping through walls, falling through terrain or spawning in water. |
| AC-06 | Navigation | Test 10 start/end pairs in both modes, including a blocked vehicle approach and a missed turn. Pins and routes match the world and reach valid entrances. |
| AC-07 | Living streets | Check lane caps, yielding and recovery. Observe three busy junctions for five minutes each at both lighting presets. No persistent deadlocks, vehicles on steps or blocked pedestrian routes. |
| AC-08 | Activity and saves | Test backup recovery, both languages and graphics presets. Finish, cancel, retry and reload the parcel activity. Progress survives restart without duplicate rewards. Controls, language and volume persist. |
| AC-09 | Performance | Verify on physical 2 GB hardware. A simulated budget on the 6 GB PC is preliminary only. At 720p Low, targeting 30 FPS, repeat a 20-minute market, railway station, moving train and sector-crossing run twice. D-006 requires each run to achieve 30 FPS on average or better and 95th percentile frame time ≤33.3 ms, no crashes or missing collision. Log GPU model, frame times, RAM, VRAM budget and peak usage, shared memory, evictions, free disk and settings. Check for texture loss and sustained paging. Test lower-memory devices separately before claiming support. |
| AC-10 | Delivery | Clean offline install launches, credits and controls are available, full regression passes, blocking findings closed and owner accepts the tested revision. |
| AC-11 | Railway geography | Overlay all in-scope tracks, platform edges and road crossings against the inventory. Pass AC-02 and AC-04 at the station, verify both exits and resolve every missing or incorrect connection. |
| AC-12 | Running trains | Check lane caps, yielding and recovery. Observe three complete runs covering both directions and a station stop. No visible jumps, derailed coaches, platform clipping or road conflicts. Verify crossing queues clear and grade-separated traffic continues. |
| AC-13 | Vehicle audio only | Isolate each enabled emitter at 10 m, 99 m, 100 m and 120 m. Verify audible near sound, attenuation and zero signal from 100 m. Test GDO arrivals and departures with audible rolling sound during movement and no rolling sound at rest. Muting silences all output and persists after restart. |
## Delivery and verification

Use the workspace root for development. Record setup, build, run and test commands in the project README when the engine is selected. Keep evidence by task and revision under evidence/ and index sanitized results in [Testing](TESTING.md). Deliver a Windows build if confirmed, source, map import instructions, attribution, comparison pack and known limitations. No release or spending without owner authorization.

## First playable P-001 | D-007
Open [Play 01](../index.html). Visit three locations, walk, switch to bike mode and watch the train. See [controls and limitations](../README.md). Release requirements remain unchanged.
- P-002 Street Drive — Local car exploration, animated pedestrians, two-way market traffic and a five-stop delivery. Prototype cash is session-only.
- P-003 | Prototype extension — Shared photo textures, player-car impact deformation, train strikes and 100/200/300 km/h boost. Separate test lane excluded from map accuracy. Existing character protection remains.
- P-004 | Two-car collision effects and clickable boost. Keep test lanes separate from town geography. Use limited debris pools and independent damage for struck cars.
- P-005 | Speed-sensitive grip, handbrake drift and recovery, rear tyre marks, smoke and squeal. Practice arena separate from mapped streets.
- P-006 | Cockpit, steering, speed instruments, camera and repair controls, 300 km/h boost default.
