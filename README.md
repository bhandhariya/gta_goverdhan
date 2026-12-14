# Goverdhan • Street Drive

Open index.html locally in a WebGL2 browser. Start in the orange car. W/S accelerates or reverses, A/D steers, Space brakes. Stop and press F to exit or enter. Away from the parked car, F moves you into it on a nearby road. Drag to look around. On foot hold Shift to run. H honks in vehicles or shows a nearby pedestrian greeting on foot. E toggles bike mode, M enlarges the map, V mutes, R resets. Press 1, 2 or 3 to visit Daan Ghati, Manasi Ganga or GDO. Visit all three in one session.

Map data © OpenStreetMap contributors, ODbL 1.0, https://www.openstreetmap.org/copyright
The derived data/map.js is included under ODbL. Run node data/prepare.cjs from the root to regenerate from the bundled OSM API extracts. Coordinates use approximate metres at 27.4954 N, 77.4629 E. Three.js r160 license in vendor/LICENSE.txt.

Mapped roads, water, rails, platforms and some building footprints. Architecture, signs, heights and timing are illustrative. Flat terrain, approximate collision, simplified bazaar traffic, no train boarding or persistent saves. The train loops on a short segment.

J starts Bazaar Delivery at Daan Ghati. Follow the yellow rings in order. Brake in the fifth ring for ₹500 in-game. J cancels or starts another run. Reset and location jumps cancel deliveries. Cash lasts until reload.

Drag to orbit the car, scroll to zoom, and press P to hide or restore the HUD. Local script models.js supplies custom car geometry and materials. Building details and NPC appearances are artistic approximations.

## Boost and damage

Press 4 for the separate simulated test lane, B to cycle the selected top speed (100, 200 or 300 km/h), and hold Shift + W to boost in a healthy car. Space brakes. Press 1 to return to town. The lane is outside the mapped area. Car exit is disabled on the test lane.

Vehicle and wall collisions can dent the player's car, reduce engine power and produce sparks, sound and smoke. A moving train strike disables the car. R resets the location and vehicle, cancelling a delivery. Damage is a game approximation. Pedestrians trigger automatic stopping.

[Surface sources](data/SOURCES.md). Render resolution capped at 1440 by 900, with 1024 shadow maps. Physical 2 GB testing still pending.
