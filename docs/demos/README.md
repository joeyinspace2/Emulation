# See the difference

Each GIF swipes between two versions of the same photo. It pauses at each end so you can see the change. All edits come from EMULSN's own photo editor.

## A warm glow around bright lights

Halation adds a soft, warm glow around bright parts of a photo. Watch the white letters and the orange ring as the divider moves.

![A divider swipes between a neon sign with halation off and on](halation-swipe.gif)

## Two lab scanner looks

Both sides use the Portrait 400 film look. Only the scanner changes. Compare the skin tones, the red flag, and the blue suit.

![A divider swipes between the Frontier and Noritsu scanner looks on the same portrait](lab-scanners-swipe.gif)

## Original color to Golden 200

See how Golden 200 changes the green trees and blue water.

![A divider swipes between a landscape with its original colors and the Golden 200 film look](golden-color-swipe.gif)

## Golden 200 to Cine 500T

The same photo can have a different feel. Compare the warmer greens of Golden 200 with the cooler colors of Cine 500T.

![A divider swipes between the Golden 200 and Cine 500T film looks on the same landscape](film-colors-swipe.gif)

These are creative film and scanner effects. They are not exact copies of real film or scanner results. GIFs also use fewer colors than a full photo export.

## Settings used

The framing stays the same on both sides of each comparison. Exposure and white balance stay at their defaults. No extra grain is added.

| GIF | Left side | Right side |
| --- | --- | --- |
| Halation | [Glow off](recipes/halation-off.emulsion.json) | [Glow on](recipes/halation-on.emulsion.json): amount 90, threshold 55, radius 70, hue 12 |
| Lab scanners | [Portrait 400 + Frontier](recipes/scanner-frontier.emulsion.json) | [Portrait 400 + Noritsu](recipes/scanner-noritsu.emulsion.json) |
| Golden color | [Original color](recipes/color-original.emulsion.json) | [Golden 200](recipes/color-golden.emulsion.json) |
| Film colors | [Golden 200](recipes/color-golden.emulsion.json) | [Cine 500T](recipes/color-cine.emulsion.json) |

The scanner controls use their default values. The halation amount is set high to make the added glow easy to see. The neon sign already has some glow in the original photo.

## Photo credits

- **Neon sign:** [Round open neon](https://commons.wikimedia.org/wiki/File:Round_open_neon_(Unsplash).jpg), by **Finn Hackshaw**, from Unsplash. The source is marked [CC0 1.0](https://creativecommons.org/publicdomain/zero/1.0/).
- **Portrait:** [Eileen Collins, early NASA portrait](https://commons.wikimedia.org/wiki/File:Eileen_Collins,_early_NASA_portrait.jpg), **NASA**. The source is marked public domain in the United States as a U.S. government work.
- **Landscape:** [The Teton Range](https://commons.wikimedia.org/wiki/File:The_Teton_Range-NPS.jpg), **National Park Service**. The source is marked public domain in the United States as a U.S. government work. The individual photographer is not named.

The photos were cropped and edited for these demos. Their use does not imply an endorsement of EMULSN by the photographers, the person shown, NASA, or the National Park Service. They are not loaded by the photo editor.

## Rebuild the GIFs

This part is for developers. The generator renders the saved recipes through the real editor, adds labels and a moving divider, then uses FFmpeg to make the GIFs. It does not add any photo effects outside EMULSN.

1. Install the project's Node dependencies with `npm ci`. Install FFmpeg and Chromium as well.
2. Download the three source photos below into one folder, using the listed file names. The source photos are not included in this repo.
3. From the repo folder, run `node scripts/generate-demo-gifs.mjs /path/to/source-photos`.

Set `EMULSION_BROWSER` to your Chromium executable if needed. An optional second folder argument keeps the full-color renders, preview frames, and lossless videos for review. Without it, temporary files are removed after the run. The finished GIFs are written here, in `docs/demos/`.

| Save as | Download |
| --- | --- |
| `neon.jpg` | [Original neon photo](https://upload.wikimedia.org/wikipedia/commons/7/7c/Round_open_neon_%28Unsplash%29.jpg) |
| `portrait.jpg` | [Original NASA portrait](https://upload.wikimedia.org/wikipedia/commons/f/f2/Eileen_Collins%2C_early_NASA_portrait.jpg) |
| `teton.jpg` | [Original Teton photo](https://upload.wikimedia.org/wikipedia/commons/7/7c/The_Teton_Range-NPS.jpg) |

Source file SHA-256 checksums:

```text
ee621f020801a3fd54e7ea06e9225dcc9198f5aff5e3300791e9cb0a2d4c4e80  neon.jpg
788e97c3a72c1a3e06a21a24841a6e4b71b38df7b37c0699658b091043b45207  portrait.jpg
3c774c708a71f47200d382ebe82b76483d1b520c0e312f4ff8f25db22e0e39df  teton.jpg
```

Each GIF is 960 × 852 pixels, loops forever, and runs for 7.2 seconds. Each end holds for 1.8 seconds. Each swipe lasts 1.8 seconds, with a slow start and stop, at 20 frames per second. A shared color palette keeps still areas steady during the swipe.
