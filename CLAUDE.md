# BHMTH (pronounced "Behemoth")

3D mobile web game. Three.js + TypeScript + Vite. Portrait, phone-first, touch only.

## The game
- You climb giant kaiju, get swallowed, and punch their heart from inside with boxing combos.
- Each kaiju is bigger than the last.
- Climbing holds pulse with the kaiju's heartbeat. Grabbing on the beat is fast; grabbing off the beat slips.
- Between levels, the player briefly steers the dying kaiju to slam it into the next one.

## Feel
- Almost no text on screen. Communicate with motion, color, sound and shake.
- Simple, punchy, juicy feel like Balatro: big hit-stop, squash and stretch, screen shake, satisfying sounds.

## Code rules
- Keep code simple. Split it into these folders:
  - `src/main.ts`: entry point, wiring only
  - `src/game/`: game loop, state, shared clocks (heartbeat)
  - `src/player/`: the climber/boxer
  - `src/kaiju/levels/`: one file per kaiju level
  - `src/inside/`: the swallowed/heart-punching phase
  - `src/fx/`: juice: particles, shake, flashes, sound
  - `src/input/`: touch input and gestures
  - `src/ui/`: minimal on-screen UI
  - `public/models/`, `public/audio/`: assets
  - `docs/`: design notes
- Only change what each prompt asks. No drive-by refactors.
- Must run smoothly on a phone browser: keep draw calls and polygon counts low, cap pixel ratio at 2, no heavy post-processing, reuse geometries/materials, avoid per-frame allocations.
- Touch only: use pointer events, no hover or keyboard-only controls.

## Build and deploy
- `npm run dev` (serves on the LAN so you can test on a phone), `npm run build`.
- Vite `base` is `/BHMTH---Mobile-Game/` (must match the repo name). Every push to `main` deploys to GitHub Pages via `.github/workflows/deploy.yml`.
