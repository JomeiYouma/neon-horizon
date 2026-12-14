# Neon Horizon

Three.js rhythm game in a synthwave setting, with notes generated from any song.

**Play online:** https://jomeiyouma.github.io/neon-horizon/

Spheres roll along the lines of a neon grid and are hit with the keyboard
(`A` `Z` `O` `P`) when they reach the rings. The notes are not written by
hand: they are derived from the song itself when it loads.

![A game in progress: spheres on the grid, combo counter and sun on the horizon](docs/partie.webp)

## Features

- Load any audio file (MP3, WAV, OGG…). It is decoded and analysed in the
  browser, nothing is uploaded.
- Note chart generated from the song: onset detection, beat tracking, note
  density that follows the intensity of each passage.
- Perfect / Good / Miss judgements, combo, end-of-song results (max combo,
  accuracy).
- Synthwave scene that reacts to the music, or to the microphone when the
  source is switched.
- Sliders (bottom right) for the height, speed and amplitude of the terrain.

The interface is in French.

## How to play

1. Pick an audio file on the start screen.
2. Press `Space` to start, then `A` `Z` on the left and `O` `P` on the right.
3. At the end of the song: number of Perfect, Good and Miss, max combo and
   accuracy.

## How it works

- **Chart generation** (`src/lib/chart.js`): spectral flux to find onsets,
  beat tracking, then notes placed on a 16th-note grid. The number of notes
  follows the intensity of the passage, and the lane depends on the pitch of
  the sound: low on the left, high on the right.
- **Gameplay** (`src/rhythm.js`): 50 ms (Perfect) and 120 ms (Good) windows
  around each note, compensated for the audio output latency. Spheres, rings
  and shockwaves are drawn with shaders.
- **Audio** (`src/lib/audio.js`): a single Web Audio graph. A miss muffles the
  song for a moment (lowpass filter), and the feedback sounds are synthesised
  and unpitched so they never clash with the song's key.
- **Scene** (`src/script.js`): three planes looped endlessly, terrain animated
  in the vertex shader, dithered distance fade, bloom and RGB shift. During a
  game the scroll is locked to the tempo so the spheres stay on the grid lines.

## Stack

Three.js, Web Audio API, GLSL shaders, Vite.

## Run locally

```bash
npm install
npm run dev     # development server
npm run build   # production build in dist/
```

In development, a song placed in `static/` as
`one-more-time--aerodynamic.mp3` is loaded by default. MP3 files in that
folder are not versioned.

The live site is served by GitHub Pages from the `gh-pages` branch, which
holds the contents of `dist/`.

## Credits

Academic project, MMI3 (front-end development, 2026), built from the
[Three.js starter](https://github.com/rdad/three-starter) provided for the
course.
