# Goverdhan • Street Drive

Open index.html locally in a WebGL2 browser. Start in the orange car. W/S accelerates or reverses, A/D steers, Space brakes. Stop and press F to exit or enter. Away from the parked car, F moves you into it on a nearby road. Drag to look around. On foot hold Shift to run. H honks in vehicles or shows a nearby pedestrian greeting on foot. E toggles bike mode, M enlarges the map, V mutes, R resets. Press 1, 2 or 3 to visit Daan Ghati, Manasi Ganga or GDO. Visit all three in one session.

Map data © OpenStreetMap contributors, ODbL 1.0, https://www.openstreetmap.org/copyright
The derived data/map.js is included under ODbL. Run node data/prepare.cjs from the root to regenerate from the bundled OSM API extracts. Coordinates use approximate metres at 27.4954 N, 77.4629 E. Three.js r160 license in vendor/LICENSE.txt.

Mapped roads, water, rails, platforms and some building footprints. Architecture, signs, heights and timing are illustrative. Flat terrain, approximate collision, simplified bazaar traffic, no train boarding or persistent saves. The train loops on a short segment.

J starts Bazaar Delivery at Daan Ghati. Follow the yellow rings in order. Brake in the fifth ring for ₹500 in-game. J cancels or starts another run. Reset and location jumps cancel deliveries. Cash lasts until reload.

Drag to orbit the car, scroll to zoom, and press P to hide or restore the HUD. Local script models.js supplies custom car geometry and materials. Building details and NPC appearances are artistic approximations.

## Boost and damage

Press 4 for the speed lane or 5 for the two-car crash lane. Choose 100, 200 or 300 km/h on the dashboard, then click BOOST to accelerate automatically. Click STOP BOOST to coast. Space brakes and cancels boost. B cycles the target. Shift + W still works manually. Press 1 to return to town. The lane is outside the mapped area. Car exit is disabled on the test lane.

Both vehicles can deform, shed bumpers, lose glass and roll over depending on collision severity. A struck traffic car stops after sliding. R restores both vehicles. A moving train strike disables the car. R resets the location and vehicle, cancelling a delivery. Damage is a game approximation. Pedestrians trigger automatic stopping.

[Surface sources](data/SOURCES.md). Render resolution capped at 1440 by 900, with 1024 shadow maps. Physical 2 GB testing still pending.

### Drift practice
Press 6 for the separate practice arena. Accelerate with W to 70–100 km/h, turn with A or D and tap X to lock the rear wheels. Release X and steer gently the other way to recover. X cancels boost. Space brakes normally. R resets the car and clears skid effects. See Goverdhan-drift.mp4.

### Driver view
C or Cockpit / Chase switches camera while driving. K or Repair stops and restores a damaged car in place. R resets the checkpoint. For 300 km/h press 4 and click BOOST with a healthy car. Default boost target is 300. W alone tops out at 100. Speed uses vehicle velocity. Gear and RPM are illustrative. A rollover returns the camera to chase view.
