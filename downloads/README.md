# Download EMULSN

**Make Your Photos Look Like Film.**

| Choose your workflow | Download | What you need |
| --- | --- | --- |
| Edit photos yourself | [Browser editor](https://github.com/joeyinspace2/Emulation/raw/refs/heads/main/Emulsion.html) | A current desktop browser with WebGL2; Chrome or Edge offers full folder support |
| Edit with an AI coding agent | [Agent plugin ZIP](https://github.com/joeyinspace2/Emulation/raw/refs/heads/main/downloads/emulsion-plugin-v0.2.0.zip) | Node.js 22+ and a supported client; Chromium for CLI rendering |

Save the browser editor as `Emulsion.html` and open it in your browser. The filename is retained for compatibility with previous versions. No terminal, account, or API key is needed for manual editing. [Start with your first photo](../docs/getting-started.md).

The plugin ZIP includes the skill, local renderer, manifests, guides, examples, third-party notices, and decoder sources. Its first setup installs locked dependencies and optionally Chromium. [Plugin installation and CLI guide](../docs/automation.md#install-the-agent-plugin).

These files follow the repository's main branch. For a versioned snapshot, use the [published releases](https://github.com/joeyinspace2/Emulation/releases/latest). Published releases may predate the EMULSN rebrand.

Verify a checkout with `cd downloads && sha256sum -c SHA256SUMS`. Rebuild the artifacts from the repository root with `npm ci && npm run build && npm run package:release`.
