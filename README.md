<div align="center">

# Raycasting Engine in C

### From a 2D grid to a world you can walk through.

**A first-person raycasting engine built from scratch with C99 and raylib — no 3D engine, no 3D APIs, just geometry, algorithms, and pixels.**

[![Live interactive showcase](https://img.shields.io/badge/Explore-Interactive%20Showcase-b8ef71?style=for-the-badge&logo=githubpages&logoColor=172116)](https://amirhosseinrezaaie.github.io/Raycasting-Engine-C/)
[![C99](https://img.shields.io/badge/Language-C99-526e8c?style=flat-square&logo=c)](https://en.cppreference.com/w/c/99.html)
[![raylib](https://img.shields.io/badge/Graphics-raylib-8fc24e?style=flat-square)](https://www.raylib.com/)
[![GitHub Pages](https://img.shields.io/badge/Deployment-GitHub%20Pages-202a23?style=flat-square&logo=github)](https://pages.github.com/)

<br/>

**[▶ Visit the interactive project](https://amirhosseinrezaaie.github.io/Raycasting-Engine-C/)**

</div>

---

## The idea

What does it take to turn a handful of squares into a three-dimensional world?

This project explores the answer by implementing a classic **raycasting renderer** from the ground up. A 2D grid describes the world. Rays travel through that grid, find the nearest wall, and turn hit distances into vertical strips on the screen. Put those strips together and a maze becomes a first-person environment.

The engine is inspired by the visual techniques behind early first-person games such as *Wolfenstein 3D*. Its rendering pipeline is written in C99; [raylib](https://www.raylib.com/) provides the window, keyboard/mouse input, and drawing primitives.

## Explore the engine

The interactive showcase follows the same order as the engine itself. Scroll through the world map, player movement, collision checks, DDA ray traversal, perspective projection, and a live parameter playground.

<div align="center">

**[Open the live interactive showcase →](https://amirhosseinrezaaie.github.io/Raycasting-Engine-C/)**

</div>

## What is inside

| Part | What it does |
| --- | --- |
| **World map** | Represents walls and empty cells in a 24 × 24 grid. |
| **Player** | Tracks position, direction, and camera plane. |
| **Movement & collision** | Handles frame-time-scaled movement, strafing, rotation, and wall checks. |
| **DDA raycasting** | Traverses grid cells to find the first wall hit for each screen column. |
| **Perspective projection** | Converts perpendicular wall distance into screen-space wall height. |
| **Shading** | Applies distance-based brightness and side-dependent wall tones. |
| **Map editor** | Switches to a top-down view where walls can be placed and removed. |
| **Map persistence** | Saves and loads custom maps with F5 and F9. |

## Controls

| Key / input | Action |
| --- | --- |
| `W` / `S` | Move forward / backward |
| `A` / `D` | Strafe left / right |
| `←` / `→` | Rotate the camera |
| `M` | Toggle 3D play and 2D map editor |
| Left mouse button | Place a wall in the map editor |
| Right mouse button | Remove a wall in the map editor |
| `F5` / `F9` | Save / load the map |
| `H` | Toggle the help screen |
| `Esc` | Quit |

## Build and run the C engine

The included Makefile currently targets a Windows raylib installation at `C:\raylib`.

1. Install GCC / MinGW and [raylib](https://www.raylib.com/).
2. Make sure the raylib headers and library are available at the paths configured in `Makefile`.
3. From the repository root, run:

   ```bash
   make
   ./raycaster.exe
   ```

The frontend is a separate project under `web/`; it does not replace or modify the C renderer. Its browser visualization is a TypeScript implementation of the same grid traversal and projection ideas, intended for interactive explanation and experimentation.

## Technology

- **Core engine:** C99
- **Windowing and drawing:** raylib
- **Algorithms:** DDA grid traversal, vector geometry, perspective projection, distance shading
- **Interactive showcase:** Next.js, React, TypeScript, Canvas 2D
- **Deployment:** GitHub Actions and GitHub Pages

## Project structure

```text
.
├── main.c                 # Game loop, input, and play/editor modes
├── constants.h            # Engine settings
├── map.c / map.h          # World grid
├── player.c / player.h    # Player and camera state
├── raycaster.c / .h       # DDA raycasting and wall rendering
├── map_io.c / map_io.h    # Map save/load
├── Makefile               # C engine build
├── font/                  # Supplied font families
├── web/                   # Next.js interactive project showcase
└── .github/workflows/     # GitHub Pages deployment
```

## About the creator

<div align="center">

<img src="web/public/images/creator.webp" width="150" alt="Amirhossein Rezaaie" />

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

[Back to top ↑](#raycasting-engine-in-c)

</div>
