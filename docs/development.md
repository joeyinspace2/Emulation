# Develop and verify

The source files are in `src/`. `npm run build` embeds them and the locked LibRaw dependency into `Emulsion.html`. It intentionally updates that tracked distribution file. `build/package-lock.json` retains the original build-directory dependency path for older setups; the root lockfile is the development entry point.

```sh
npm ci
npm run build
npm test
npm run test:browser
npm run package:release
```

Tests exercise strict recipe validation, actual headless PNG/JPEG/WebP rendering, source/output protection, extracted plugin structure, offline browser edits, recipe/history/asset round-trips, and synthetic DNG decoding. Browser tests can use `EMULSION_BROWSER` and use software WebGL.

Same-environment PNG checks guard repeatability. Bit-identical pixels across different GPUs, browser versions or image encoders are not guaranteed. RAW compatibility follows LibRaw; the synthetic fixture does not certify every camera format. Full-resolution processing remains subject to the browser's memory and GPU texture limits. Film looks are artistic approximations, not manufacturer profiles.


See [CONTRIBUTING.md](../CONTRIBUTING.md) for release checks and [automation](automation.md) for CLI and browser API usage.

## GitHub About listing

Use this copy in the repository's About description:

> EMULSN - Make Your Photos Look Like Film. A free photo editor for your browser. Add film colors, grain, and glow. Edit RAW photos and save your work on your computer.

Website: <https://github.com/joeyinspace2/Emulation/releases/latest>

Topics: `photo-editor`, `photography`, `film-emulation`, `raw-image`, `webgl`, `offline`, `image-processing`, `codex`, `claude-code`.

GitHub stores this listing in repository settings, separately from the README. It must be applied by a repository administrator or a connection with permission to edit repository settings; changing this file does not update About.
