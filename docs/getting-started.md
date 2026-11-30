# Your first photo in EMULSN

**Make Your Photos Look Like Film.** This guide takes you from the download to a finished photo. The browser editor needs no account, subscription, or installation.

## 1. Open the editor

[Download EMULSN](https://github.com/joeyinspace2/Emulation/raw/refs/heads/main/Emulsion.html) and save the file as `Emulsion.html`. Open it with a current desktop version of Chrome or Edge for the fullest folder support. Other browsers with WebGL2 can use individual-photo import and download exports, subject to browser support.

The filename comes from EMULSN's original name, Emulsion. It is the complete editor, not an installer. Once you have the file, the browser editor works offline.

If your computer opens the file in a text editor, right-click it and choose **Open with** → your browser. If your browser displays the HTML source at the download link, save the linked file, keep the `.html` extension, and open the saved copy.

## 2. Add a photo

Choose **Add photos** and select a JPEG for your first edit. You can also select PNG, WebP, browser-supported AVIF, or a supported RAW photo. Double-click the thumbnail in Library to enter Develop. With a thumbnail focused, **Enter** also opens it.

For a whole shoot, choose **Open folder**. If the browser requests permission to edit the folder, that lets EMULSN save its catalog and exports beside your photos. Original photo files are not edited.

## 3. Build your look

1. Pick a preset in the **Looks** list on the left.
2. Adjust **Exposure** and white balance in the right-hand **Develop** tab.
3. Open **Film** for film stocks, grain, and halation (the glow around bright areas).
4. Try **Lab scanner** for a Frontier or Noritsu-inspired finish. Each has its own controls; **None** removes the scanner stage.
5. Choose **Before** to view the original, or **Split** to compare. **Undo** steps back through changes; **Reset** removes the photo's adjustments.

You can add crop, healing, and masks as you become familiar with the editor. [More about film looks and scanners](film-and-scanners.md).

## 4. Export your photo

Choose **Export** in the top-right corner. JPEG is a convenient choice for sharing; PNG is lossless; WebP is useful for web images. Choose a size and keep the default `-edit` suffix to distinguish the result from the source.

The dialog tells you where the export will go. With a writable folder library, exports go into **Emulsion Exports** inside that folder. Otherwise, exports download through your browser, or you are prompted for a destination for a batch.

Export creates a finished image. It does not save the editable adjustments inside that image.

## 5. Keep your edit for later

With the photo open, choose **Recipes → Use current edits → Save recipe**. Keep the downloaded `.emulsion.json` file with your original photo.

To resume, reopen the original photo, then choose **Recipes → Import recipe → Apply recipe**. Applying a recipe replaces the current adjustments; **Undo** restores the previous edit. A recipe includes adjustments and any embedded brush masks or selected LUT, but not the original photo.

EMULSN also saves edits automatically. The save message at the top tells you where:

| Message | What it means |
| --- | --- |
| Saved to Emulsion Catalog.json | A catalog is saved in your photo folder. Keep it with your photos. |
| Saved in this browser | Edits are in this browser's storage. Clearing browser data, changing profiles, or moving the editor can make them unavailable. Save a recipe for a portable copy. |

## Useful shortcuts

| Action | Shortcut |
| --- | --- |
| Library / Develop | G / D |
| Undo / Redo | Ctrl or Cmd + Z / Shift + Ctrl or Cmd + Z |
| Export | Ctrl or Cmd + E |
| Compare with original / Split view | Backslash / Y |
| Crop / Heal / Mask | C / Q / M |
| Rate a photo / Clear rating | 1–5 / 0 |

## Troubleshooting

**The editor will not open or asks for WebGL2.** Update your browser and enable graphics acceleration in its settings, then restart it. Managed computers can block local HTML or graphics features. Developers can serve a checkout locally with `npm ci` and `npm run preview`; see the [development guide](development.md).

**Open folder is unavailable or edits only save in the browser.** Try current desktop Chrome or Edge, allow the folder permission, or use **Add photos**. You can always save a recipe and export through downloads.

**My RAW file will not open.** Camera support depends on LibRaw and the specific file. Try another file or a JPEG export. When reporting a problem, include the camera model and file extension. HEIC/HEIF is not in the supported import list; export a JPEG first.

**The editor is slow or reports a graphics-memory error.** Try a smaller image and close other graphics-heavy tabs. Saving at a smaller export size does not reduce the memory needed to decode the source photo. Save a recipe before reloading when possible.

**I cannot find my export.** Check the destination shown in the export dialog, your browser's Downloads list, and the **Emulsion Exports** folder if you opened a writable library. Your browser may ask to allow multiple downloads for a batch.

**My edits disappeared after reopening.** Open the same photo folder and allow access, or reimport your saved recipe. Browser-only storage is not a portable backup; keep recipes and originals together.

**Does EMULSN upload my photos?** The standalone browser editor processes them on your device and requires no account or remote rendering service. If you explicitly supply a photo to a cloud coding agent, it is processed in that agent's environment. [Agent setup and privacy details](automation.md).

**Can I use my phone?** The current workspace is designed for a desktop or laptop. Mobile use and every camera/browser combination have not been validated.

Still need help? [Open a bug report](https://github.com/joeyinspace2/Emulation/issues/new?template=bug_report.yml). Share the browser, operating system, file type, and reproduction steps; only attach photos you are comfortable making public.

[Back to EMULSN](../README.md)
