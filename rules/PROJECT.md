# GTA Goverdhan | Project requirements v0.2

Owner — Workspace owner. Working title only. Build an original third-person open-world exploration and driving game set in real Govardhan, Mathura, India. Use original characters, interfaces, vehicles, missions and artwork. The real town determines the layout.

## Player experience

A local player should be able to leave a familiar junction, follow remembered turns without the minimap, recognize the correct entrance and arrive at the expected distance. Preserve real geography even where a shortcut would make a mission easier. Offer free exploration from the first playable build.

Owner priority — reproduce Govardhan's real map and appearance at 1:1 scale. The following boundaries, features, thresholds and Windows PC offline single-player target are proposals. Confirm them in [Decisions](DECISIONS.md). Engine, reference date, timeline, budget and final release name remain open. Default roles follow [AGENTS.md](AGENTS.md).

## Geographic coverage

- First playable area — Daan Ghati public approach through the bazaar to a public Manasi Ganga ghat. Survey both ends, every intermediate turn and adjoining lane entrances before choosing the exact path. Provide a nearby legal driving segment if this walk is pedestrian-only.
- Full target — the entire town within an owner-reviewed polygon, including small public lanes, approach roads to defined exits, markets, water bodies, ghats and the visible Giriraj ridge. Draw the polygon on a dated map and record every boundary crossing. The pilot never substitutes for the full town.
- Proposed extension within the full build — both Badi and Chhoti Parikrama walking circuits. Inventory Aanyor (Annyor), Govind Kund, Poonchhari Ka Lautha, Jatipura, Kusum Sarovar, Radha Kund and Shyam Kund. Verify local spellings, entrances, route variants and coverage beyond town limits. This list is an inventory, not turn directions. Measure actual paths without forcing a nominal distance.
- Keep real lane widths, junction angles, dividers, stairs, shorelines, orientation and relative heights. Separate walkable, drivable, restricted and unknown access. Preserve visible private exteriors without modelling private interiors. Mark exits beyond the playable boundary on the map.

## Map production and evidence

1. Freeze a dated source inventory. Start with [OpenStreetMap data](https://download.geofabrik.de/asia/india.html). Check [attribution and ODbL terms](https://www.openstreetmap.org/copyright) for the intended distribution. Use the [regional study map](https://indiarca.org/wp-content/uploads/2025/04/Urban-India_STC-1.0-Edition.pdf#page=81) and [route guide](https://brajchaurasi.com/parikrama/govardhan-parikrama-marg-guide/) as cross-checks only. These references do not establish street-level accuracy.
2. Collect permitted recent photos, independent GPS tracks, measurements and elevation references. Record source ID, date, location, direction, uncertainty, usage rights and attribution. Remove identifiable faces and plates from shared references. Never copy proprietary map tiles or unlicensed imagery into the game.
3. Store source coordinates in WGS84. Convert to local metres using a recorded projected CRS, origin, axis mapping and elevation datum. Preserve stable feature IDs across terrain, rendered roads, collision, navigation and minimap. One world metre equals one real metre.
4. Maintain a feature register with geometry, names in Hindi and English, access by travel mode, evidence IDs, confidence and last check. Mark each feature verified, estimated, disputed or missing. Track gaps by street and block. Preserve source conflicts for field checks. Never silently invent missing connections.
5. Produce a north-up overlay, a junction comparison table and paired reference/game views. Compare with independent observations excluded from construction. Record worst errors as well as typical errors. Where evidence is too weak to measure a tolerance, mark it unverified.
6. Model distinctive facades individually. Match building heights, rooflines, shop spacing, Hindi signage, paving, overhead wiring, trees, water edges, steps and sightlines from both directions. Use modular assets only where references support repetition. Label temporary scenery in the review build.

## Goverdhan railway | Required

Include [Goverdhan station GDO](https://mapcarta.com/36064046) and the [Mathura–Alwar corridor](https://railtribe.in/station/goverdhan-gdo) inside the playable boundary. Extend the polygon to include the station approach and tracks to both map exits. These links identify the location only. Verify the current layout before modelling.

- Compare dated OSM rail lines with permitted imagery and owner photos from public viewpoints. Inventory each track centreline, curve, branch, platform edge, entrance, station facade, bilingual nameboard, approach road and crossing. Record bridges and underpasses at their actual levels. Never infer track count or platform assignments from a single pin.
- Use the same metric alignment for visible rails, train motion and map. Check both station ends, platform edges and every road intersection against independent references under AC-02. Match approach and platform views under AC-04.
- Simulate a passenger train entering, slowing, stopping alongside a verified platform and departing. Run through services where supported by references. Follow curves with each coach, preserve spacing and keep trains continuous across streamed sectors. Use simulated timings. Boarding, train driving and live schedules are deferred.
- At verified level crossings hold road traffic during train passage and resume after clearance. Keep bridges and underpasses independently traversable.

## Reference PC and sound

Windows x64, i5-8400, 32 GB RAM, RTX 3050 6 GB and 466 GB NVMe total. Check free space before installing tools or importing data. Start at 1080p Medium, 30 FPS target, ray tracing off. Stream sectors from SSD, instance repeated scenery, use lower detail at distance and limit distant traffic updates. Start with a 5 GB dedicated graphics memory target. Profile before increasing density. Reduce shadows, texture detail and distant simulation first, preserving map dimensions.

Vehicle audio only for this phase. Interpret vehicles as road vehicles and trains. Include engines, tyres, brakes, horns and train rolling sounds with distance attenuation and one vehicle volume slider. Keep music, voices, footsteps, ambient loops, station announcements, crossing bells and UI sounds silent.

## Proposed gameplay and presentation

- Walk, run, rotate a third-person camera, interact, enter and exit an original compact car, steer, brake, reverse and recover to the nearest valid point. Use WASD, mouse, Shift, E, Space, M and Esc with visible prompts and remapping.
- Show a north indicator, player heading, bilingual place search, waypoint and remaining route distance. Recalculate after a missed turn. Offer walking directions when a vehicle cannot reach the entrance. Keep the HUD hideable.
- Add left-side traffic on verified vehicle roads, pedestrians, cycles and e-rickshaws. Respect barriers, crowds and pedestrian zones. Provide daylight and evening lighting.
- First activity — collect a parcel at a market stall, travel on allowed roads, park and finish on foot at a public meeting point. Support cancel, retry, checkpoint recovery and return to free roam. Save position, completed activities and settings locally.
- Prioritize public exteriors and respectful exploration. Multiplayer, monetization, combat, unrelated cities and full building interiors are outside the proposed first release.

## Acceptance criteria

Proposed numerical targets require owner review. Apply geographic checks separately to the pilot and every full-map sector. A pilot pass applies only to its surveyed area.

| ID | Scenario | Pass condition and evidence |
| --- | --- | --- |
| AC-00 | Planning audit | All criteria map to ordered tasks with owners, dependencies and verification steps. |
| AC-01 | Scope and provenance | Approved polygon, reference date, route list, source rights and gap register exist. Every shipped asset has a source record. |
| AC-02 | Scale and location | Coordinate round trip within 0.1 m. At least 20 independent checkpoints across the town and 5 in the pilot. Median horizontal error ≤3 m, maximum ≤8 m. Each measured route within 2% of reference length. |
| AC-03 | Network and coverage | Compare all inventoried public junctions, lanes and access tags. Zero missing or invented connections, wrong turns or unresolved required features. Walk both approved loops end to end with no teleport or gap. |
| AC-04 | Local resemblance | For each key landmark compare approach, entrance and reverse views at matched camera height, heading and field of view. Owner confirms silhouettes, street order, signs and sightlines. Record exceptions individually. |
| AC-05 | Movement | Complete pilot walk and drive, reverse, enter and exit 10 times, recover from a stuck state. No clipping through walls, falling through terrain or spawning in water. |
| AC-06 | Navigation | Test 10 start/end pairs in both modes, including a blocked vehicle approach and a missed turn. Pins and routes match the world and reach valid entrances. |
| AC-07 | Living streets | Observe three busy junctions for five minutes each at both lighting presets. No persistent deadlocks, vehicles on steps or blocked pedestrian routes. |
| AC-08 | Activity and saves | Finish, cancel, retry and reload the parcel activity. Progress survives restart without duplicate rewards. Controls, language and volume persist. |
| AC-09 | Performance | On the reference PC at 1080p Medium, repeat a 20-minute market, railway station, moving train and sector-crossing run twice. Target 95th percentile frame time ≤33.3 ms, no crashes or missing collision. Log frame times, RAM, dedicated GPU memory, free disk and settings. |
| AC-10 | Delivery | Clean offline install launches, credits and controls are available, full regression passes, blocking findings closed and owner accepts the tested revision. |
| AC-11 | Railway geography | Overlay all in-scope tracks, platform edges and road crossings against the inventory. Pass AC-02 and AC-04 at the station, verify both exits and resolve every missing or incorrect connection. |
| AC-12 | Running trains | Observe three complete runs covering both directions and a station stop. No visible jumps, derailed coaches, platform clipping or road conflicts. Verify crossing queues clear and grade-separated traffic continues. |
| AC-13 | Vehicle audio only | Test on foot away from vehicles, beside traffic and at GDO during arrival and departure. Only vehicles sound. Muting silences all output and persists after restart. |
## Delivery and verification

Use the workspace root for development. Record setup, build, run and test commands in the project README when the engine is selected. Keep evidence by task and revision under evidence/ and index sanitized results in [Testing](TESTING.md). Deliver a Windows build if confirmed, source, map import instructions, attribution, comparison pack and known limitations. No release or spending without owner authorization.


