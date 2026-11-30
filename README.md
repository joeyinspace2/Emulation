<p align="center">
  <img src="assets/emulsn-logo.png" alt="EMULSN logo: a bright center with a warm red and orange film glow" width="120" height="120">
</p>

# EMULSN

### Make Your Photos Look Like Film

EMULSN is a free photo editor that runs in your web browser. It helps you give digital photos the look of film. Pick a look, change the colors, and save a new photo. You do not need an account, a paid plan, or any coding skills.

**[Download EMULSN](https://github.com/joeyinspace2/Emulation/raw/refs/heads/main/Emulsion.html)** · [Step-by-step guide](docs/getting-started.md) · [Get help](#need-help)

![The EMULSN editor showing a mountain photo, a list of film looks, and color controls](docs/images/editor.png)

*This is the real editor. [Photo credit](docs/images/README.md).*

## Start here

Use a desktop or laptop with a current web browser. Chrome or Edge works best when you want to open a whole folder of photos.

1. **Download the editor.** Click **Download EMULSN** above and save the file. It is called `Emulsion.html` because the app used to be named Emulsion.
2. **Open the file.** Open `Emulsion.html` in your browser. There is no app to install. If it opens as text, right-click the file and choose **Open with**, then pick your browser.
3. **Add a photo.** Click **Add photos**. Choose a photo, then double-click its small preview to open the editor.
4. **Try a film look.** Pick a look from the list on the left. Use the controls on the right to change the light and color. Click **Before** to see the original.
5. **Save your result.** Click **Export** at the top right. Choose **JPEG** for a photo that is easy to share, then click **Export** again.

The editor works offline once you have downloaded it. [See the full guide for your first photo →](docs/getting-started.md)

## Make it your own

The examples below show real EMULSN edits. Watch the divider swipe across each photo to see the change. Each clip pauses at both ends.

### Try a film look

Choose warm colors, soft tones, or black and white. Here, **Golden 200** changes the green trees and blue water in the original photo.

![A swipe compares the original landscape with the Golden 200 film look](docs/demos/golden-color-swipe.gif)

### Find your colors

The same photo can have a different feel. Compare the warmer greens of **Golden 200** with the cooler colors of **Cine 500T**.

![A swipe compares Golden 200 with Cine 500T on the same landscape](docs/demos/film-colors-swipe.gif)

### Add grain and glow

Grain adds the fine texture you see in film. **Halation** adds a warm glow around bright parts of a photo. This clip shows halation: watch the white letters and the orange ring.

![A swipe compares a neon sign with halation off and on](docs/demos/halation-swipe.gif)

### Try a different scan look

Film labs use scanners to turn film into images. The **Film** tab has effects based on the look of **Frontier** and **Noritsu** scanners. Both sides below use Portrait 400; only the scanner changes. Compare the skin tones, reds, and blues.

![A swipe compares the Frontier and Noritsu scanner looks on the same portrait](docs/demos/lab-scanners-swipe.gif)

These looks are creative effects. They are not exact copies of real film or scanner results. GIFs use fewer colors than a full photo export. [See the settings and photo credits](docs/demos/README.md).

### Fine-tune your photo

- **Change the light and color.** Make a photo brighter, bring out shadows, or adjust its colors.
- **Crop and touch up.** Trim the edges, straighten the image, or remove small spots.

## Your photos and edits

Your photos stay on your computer when you use the browser editor. EMULSN leaves the original photo alone and exports a new copy.

To keep an edit you can change later, click **Recipes → Use current edits → Save recipe**. A *recipe* is a small file that holds your edits. Keep it with your original photo. It does not contain the photo itself.

The app also saves edits in your browser, or in your photo folder if you allow it. Browser data can be cleared or lost, so save a recipe for edits you want to keep. [Learn how to save and reopen an edit](docs/getting-started.md#5-keep-your-edit-for-later).

## Which photos can I use?

Start with a JPEG or PNG. EMULSN also opens WebP, AVIF when your browser supports it, and many RAW files. RAW files hold more of the data from your camera, but support varies by camera model. For HEIC photos, save a JPEG copy first.

EMULSN is still a young project. Large photos can need a lot of memory, and the layout works best on a larger screen. Keep your original files and check your saved photos.

<a id="install-the-agent-plugin"></a>

## Use it with an AI assistant

You can also use EMULSN with Codex or Claude Code. Ask the assistant to try a film look, then adjust the result yourself in the editor.

[Set up the optional AI plugin →](docs/automation.md#install-the-agent-plugin)

The plugin needs extra setup. You do not need it to edit photos yourself. If you send a photo to a cloud AI tool, that tool uses its own online workspace.

## Need help?

Read the [help guide](docs/getting-started.md#troubleshooting) for problems with opening files, saving edits, or finding exports.

Still stuck? [Report a problem or share an idea](https://github.com/joeyinspace2/Emulation/issues/new/choose). Tell us which browser you use, what you tried, and what went wrong. Only share photos you are comfortable making public.

## Support EMULSN

Made by **Joey Pedras**. If you enjoy EMULSN, you can help support the project on Venmo: **[@joeypedras](https://venmo.com/joeypedras)**.

## More details

- [Latest release](https://github.com/joeyinspace2/Emulation/releases/latest) — published downloads. Older releases use the Emulsion name.
- [Film and scanner guide](docs/film-and-scanners.md) — a closer look at the controls.
- [Tools for developers](docs/development.md) — build and test the app.
- [AI setup and code tools](docs/automation.md) — plugin setup, commands, and the browser API.
- [Recipe file guide](docs/recipe-format.md) — how edit files work.
- [Contribute](CONTRIBUTING.md) — help improve the project.

EMULSN used to be called Emulsion. The old file names and plugin commands still work. The GitHub repo is still named `Emulation`.

The app's own code uses the [ISC license](LICENSE). Other parts keep their own licenses. See the [third-party notices](THIRD_PARTY_NOTICES.md), [included source files](third_party/sources/), and [RAW decoder details](docs/raw-decoder-build.md).
