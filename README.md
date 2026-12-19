<div align="center">

<br />

<sub>✳ &nbsp; COMPUTER GRAPHICS · REAL-TIME RENDERING · C PROGRAMMING</sub>

# RAYCASTING<br/>ENGINE <sup> / C </sup>

### A tiny 2D map. A beam of mathematics. A world in 3D.

An old-school first-person raycaster, built from the ground up with **C99 + raylib** —
then brought to the browser with **WebAssembly**.

<br />

[![PLAY THE REAL C GAME](https://img.shields.io/badge/▶%20PLAY%20THE%20REAL%20C%20GAME-b8ef71?style=for-the-badge&labelColor=172116)](https://amirhosseinrezaaie.github.io/Raycasting-Engine-C/#stage-5)

[Explore the interactive story](https://amirhosseinrezaaie.github.io/Raycasting-Engine-C/) &nbsp;·&nbsp; [Browse the source](https://github.com/AmirHosseinRezaaie/Raycasting-Engine-C) &nbsp;·&nbsp; [Report an issue](https://github.com/AmirHosseinRezaaie/Raycasting-Engine-C/issues)

<br />

![C99](https://img.shields.io/badge/Engine-C99-526e8c?style=flat-square&logo=c&logoColor=white)
![raylib](https://img.shields.io/badge/Graphics-raylib-8fc24e?style=flat-square)
![WebAssembly](https://img.shields.io/badge/Browser-WebAssembly-654ff0?style=flat-square&logo=webassembly&logoColor=white)
![GitHub Pages](https://img.shields.io/badge/Deploy-GitHub%20Pages-202a23?style=flat-square&logo=github)

<br />

| &nbsp; 24 × 24 WORLD &nbsp; | &nbsp; DDA RAY TRAVERSAL &nbsp; | &nbsp; PLAYABLE C / WASM &nbsp; |
|:---:|:---:|:---:|
| A hand-built grid maze | One ray per screen column | Same C source, in your browser |

</div>

---

## From grid cells to a first-person world

This repository contains a native C game — and now the **same C engine can run in your browser**.

The live experience compiles the project's C sources and raylib for WebAssembly using Emscripten. The browser build runs the actual game loop, raycasting renderer, keyboard controls and 2D map editor. It is not a JavaScript recreation of the engine.

<div align="center">

### [▶ LAUNCH THE LIVE C GAME](https://amirhosseinrezaaie.github.io/Raycasting-Engine-C/#stage-5)

*Scroll to Playground, click inside the game, and start exploring.*

</div>

| Controls | Action |
| --- | --- |
| `W` / `S` | Move forward / backward |
| `A` / `D` | Strafe left / right |
| `←` / `→` | Rotate the camera |
| `M` | Switch between first-person play and map editor |
| Left / right click | Place / remove walls in the editor |
| `F5` / `F9` | Save / load the map |
| `H` | Toggle the help overlay |

On phones and touch screens, use the on-screen directional pad to move and the rotation buttons to turn. The map/play, help, save/load and place/remove-wall controls are available beside it. In map-edit mode, choose a wall tool and tap a map cell.

**Your map edits are stored in the browser** using its local persistent storage. They remain on that browser and device; they are not uploaded to a server.

## The actual game

These captures are from the compiled desktop `raycaster.exe`, not generated mockups.

<table>
  <tr>
    <td width="62%">
      <img src="web/public/images/engine-play-mode.png" alt="Actual first-person raycasting gameplay" width="100%" />
      <p align="center"><strong>01 / PLAY MODE</strong><br/>First-person perspective · wall shading · minimap</p>
    </td>
    <td width="38%">
      <img src="web/public/images/engine-map-editor.png" alt="Actual 2D map editor" width="100%" />
      <p align="center"><strong>02 / MAP EDITOR</strong><br/>Edit the world cell by cell</p>
    </td>
  </tr>
</table>

<div align="center">
  <img src="web/public/images/engine-controls.png" alt="In-game keyboard help overlay" width="78%" />
  <p><strong>03 / BUILT-IN HELP</strong><br/>The controls, documented inside the game itself.</p>
</div>

> The first-person capture uses a temporary test map loaded into a separate copy of the executable to make the corridor projection visible. The repository's original C source and map were not changed for these captures.

## How the engine works

A map stores walls and empty cells. The player has a position, a direction and a camera plane. For every vertical screen column, the engine casts a ray, walks through the grid with **DDA (Digital Differential Analyzer)**, finds the first wall hit, and projects that distance into a vertical stripe.

<div align="center">

`2D MAP` → `RAY DIRECTION` → `DDA GRID STEPS` → `WALL HIT` → `PERPENDICULAR DISTANCE` → `VERTICAL STRIPE`

</div>

The perpendicular hit distance determines projected wall height:

\[
\text{wall height} \propto \frac{\text{screen height}}{\text{perpendicular distance}}
\]

Thousands of small calculations turn a flat maze into a first-person world.

## Explore the interactive showcase

The bilingual website is a visual journey through the renderer, with scroll-driven explanations, animated diagrams, and a separate browser teaching lab.

| Chapter | What you'll explore |
| --- | --- |
| **The world** | The 24 × 24 grid, walls, empty cells and player spawn. |
| **Movement & collision** | Player direction, keyboard input and wall-boundary checks. |
| **DDA raycasting** | Grid stepping, ray direction and the first wall intersection. |
| **Perspective & shading** | Perpendicular distance, wall height, side shading and depth. |
| **Live C game** | The actual C engine compiled to WebAssembly — playable in the page. |
| **Real game gallery** | Desktop captures, map editor and in-game controls. |

> The interactive controls in this chapter operate the compiled C/WebAssembly game itself. The explanatory ray diagrams in earlier chapters are visual teaching aids.

## Engine features

- C99 raycasting renderer using [raylib](https://www.raylib.com/).
- 24 × 24 maze world with player and camera vectors.
- DDA grid traversal and perpendicular-distance projection.
- Distance-based shading and side-dependent wall tones.
- First-person movement, strafing and camera rotation.
- Live 2D map editor with mouse-based wall placement/removal.
- Map save/load and minimap.
- Native desktop build and browser WebAssembly build from the same C sources.

## Build the native game

The existing Makefile targets Windows MinGW with raylib installed at `C:\raylib`.

```powershell
mingw32-make
./raycaster.exe
```

## Build the browser game

Requirements: [Emscripten SDK](https://emscripten.org/docs/getting_started/downloads.html), CMake 3.24+, Ninja, and Git.

The root `CMakeLists.txt` fetches raylib 5.5 and configures its Web platform. From an Emscripten-enabled terminal:

```bash
emcmake cmake -S . -B build-web -G Ninja -DCMAKE_BUILD_TYPE=Release
cmake --build build-web --parallel
```

The build writes `raycaster.html`, `raycaster.js`, `raycaster.wasm`, and `raycaster.data` into `web/public/game/`.

## Run the website locally

```bash
cd web
npm ci
npm run dev
```

Open `http://localhost:3000`. To run the full site with the WebAssembly game, build the C/WebAssembly artifacts first. Then create the static website:

```bash
npm run typecheck
npm run lint
npm run verify:map
npm run build
```

GitHub Actions builds the C engine for WebAssembly, verifies the generated artifacts, builds the static Next.js site and deploys both to GitHub Pages.

## Project structure

```text
.
├── main.c                 # Game loop, input and play/editor modes
├── constants.h            # Screen, map and movement settings
├── map.c / map.h          # World grid
├── player.c / player.h    # Player and camera state
├── raycaster.c / .h       # DDA ray traversal and wall rendering
├── map_io.c / map_io.h    # Map save/load
├── Makefile               # Native C build
├── CMakeLists.txt         # Emscripten / WebAssembly build
├── web/                   # Next.js showcase and WASM game shell
└── .github/workflows/     # GitHub Pages build and deployment
```

## Technology

| Layer | Tools |
| --- | --- |
| Engine | C99 |
| Window, input & drawing | raylib 5.5 |
| Browser compilation | Emscripten, WebAssembly |
| Web interface | Next.js, React, TypeScript, Canvas 2D |
| Browser map storage | Emscripten FS + IndexedDB |
| Hosting | GitHub Actions + GitHub Pages |

## About the creator

<div align="center">

<img src="web/public/images/creator.webp" width="145" alt="Amirhossein Rezaaie" />

### Amirhossein Rezaaie

Computer Engineering Student · Full-Stack Developer

[![GitHub](https://img.shields.io/badge/GitHub-AmirHosseinRezaaie-202a23?logo=github)](https://github.com/AmirHosseinRezaaie)
[![Resume](https://img.shields.io/badge/Resume-Visit%20website-b8ef71)](https://amirhosseinrezaaie.github.io/CW_project_Resume-Web-Page/)
[![Telegram](https://img.shields.io/badge/Telegram-Contact-229ED9?logo=telegram&logoColor=white)](https://t.me/amirhossein122333)
[![WhatsApp](https://img.shields.io/badge/WhatsApp-Contact-25D366?logo=whatsapp&logoColor=white)](https://wa.me/qr/DXZSKFSOLGCMH1)
[![Eitaa](https://img.shields.io/badge/Eitaa-Contact-00A884)](https://eitaa.com/amirhossein122333)
[![Instagram](https://img.shields.io/badge/Instagram-Contact-E4405F?logo=instagram&logoColor=white)](https://instagram.com/amir_hosein122333)
[![Email](https://img.shields.io/badge/Email-ah.rezaaie%40gmail.com-D14836?logo=gmail&logoColor=white)](mailto:ah.rezaaie@gmail.com)

</div>

---

<div align="center">

**Built from the first line to the first ray — with C99 and raylib.**

### [▶ PLAY THE ENGINE](https://amirhosseinrezaaie.github.io/Raycasting-Engine-C/#stage-5)

</div>
