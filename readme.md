# The Experiment

A first-person browser escape game by Chris H., DJZ, Ethan F., and Mai C. Wake in an unfamiliar building, explore its rooms, find the key, and escape. This refactor keeps the original maze, story, artwork, and sound while updating the build and opening interface.

## Run locally

Use a current Node.js release and npm:

```sh
npm ci
npm run dev
```

Open the local address printed by the development server. `npm run build` writes the production site to `dist/`; `npm test` runs the collision checks.

## Controls

- Click the intro or press Enter while it is focused to begin or continue.
- Move with WASD or arrow keys; move the mouse to look around.
- Press Q to pause or resume movement.

The current game controls require a keyboard and mouse. The intro adapts to smaller screens, but touch controls have not been added.

## Refactor status

Webpack 5 and Three.js 0.125 build on current Node without the old OpenSSL compatibility flag. Custom game models and controls are normal module exports. The cinematic intro, first room, movement, and objective display have been checked in a browser; the full key and escape sequence still needs a playthrough. The build warns about large original image and audio assets.

## Credits and license

Original game and assets: Chris H., DJZ, Ethan F., and Mai C. The original project was inspired by [Nemesis](http://icecreamyou.github.com/Nemesis/game.html). The original README identified the project as MIT licensed.
