# The Experiment

The Experiment is a 3D browser escape game created in 2020 by Chris H., DJZ, Ethan F., and Mai C. The player wakes in an unfamiliar building, explores rooms, finds a key, and escapes. The original game and its assets remain the baseline for this refactor.

## Baseline before refactor

- The intro and first 3D room render locally after a click.
- The code used Three.js, jQuery, and Webpack 4 with several custom Three.js extensions.
- A build on current Node succeeds only with the legacy OpenSSL compatibility flag.
- The existing Jest suite contains no tests.

## Refactor priorities

1. Preserve the original maze, story, artwork, sound, key, doors, and escape flow.
2. Replace the aging build setup so the game runs on a current Node release without compatibility flags.
3. Make controls and game state clear to players, and support keyboard entry into the game.
4. Separate rendering, movement, game rules, sound, and UI so each can be changed safely.
5. Verify the opening room and complete escape path in a browser.

The selected visual direction is cinematic survival horror: restrained typography, dark atmosphere, and clear prompts over the original 3D scene. The build, intro, collision guard, and first-room verification are complete on the local refactor branch. The full escape path remains to be verified.
