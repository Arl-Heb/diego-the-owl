# Diego the Owl

A little 3D owl, built entirely out of basic Three.js shapes — spheres, cones, cylinders, and torus rings, no external 3D models or textures.

His name is Diego, and he might show up in a future game.

## How he's put together

Everything starts from a handful of reusable shape helpers (mainly a "squashed sphere" function that stretches a sphere along any axis) and gets assembled into one big `owl` group:

- **Body & head** — two squashed spheres, one for the egg-shaped body and a smaller one on top for the head, with a blue "cap" sphere blended over the top.
- **Face** — two overlapping flat circles form the classic owl facial disc, with thin torus rings layered on top to fake the target-pattern markings around the eyes.
- **Eyes** — each eye is four stacked squashed spheres (white sclera, orange iris, dark pupil, tiny highlight dot), and they blink on a timer by scaling flat on the Y axis for a few frames.
- **Jewels** — small faceted octahedrons (diamond-cut shapes) ringed around the eyes and scattered across the back feathers as little gems.
- **Feathers** — rows of small flattened spheres ("scallops") placed across the body's surface using spherical coordinates, so they curve naturally around the body shape. Some rows get a jewel "eye spot" on top.
- **Wings, tufts, feet** — more squashed spheres and cones for the folded wings, head tufts, and legs, with cone-shaped toes gripping the branch.
- **Branch & trees** — cylinders for the perch and trunk, with clusters of tiny spheres for berries/cherries, and background cherry trees built from lumpy overlapping canopy spheres that fade toward the background color the further back they sit (fake depth/atmosphere).
- **Clouds & particles** — soft overlapping spheres for clouds, plus a scattered point cloud drifting slowly in the background.

## Scene setup

A standard Three.js scene: a perspective camera, a WebGL renderer with soft shadows enabled, an ambient light plus a key light and a rim light for a bit of warm/cool contrast, and fog so the background trees fade out naturally. Orbit controls let the view rotate and zoom, with a gentle auto-rotate so the scene feels alive on its own.

The whole thing animates on a render loop: the body scales slightly to simulate breathing, the owl bobs up and down, eyes blink at random intervals, and background particles drift.
