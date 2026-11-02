# Three.js (local browser bundle)

- Source: official npm package `three@0.186.1`, https://github.com/mrdoob/three.js/tree/r186
- License: MIT, preserved in `LICENSE`.
- Includes Three.js, `OrbitControls`, and `RoomEnvironment`.
- Created once with `esbuild@0.27.2 --bundle --minify --format=iife --global-name=Cell3D`.
- Entry: `export * as THREE from 'three'; export { OrbitControls } from 'three/addons/controls/OrbitControls.js'; export { RoomEnvironment } from 'three/addons/environments/RoomEnvironment.js';`

This checked-in library makes `../index.html` work offline and from `file://`. The application code is not bundled and can be edited directly.
