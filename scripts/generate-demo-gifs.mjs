// Render real EMULSN edits, then animate a comparison divider over aligned photos.
// Usage: node scripts/generate-demo-gifs.mjs SOURCE_DIRECTORY [WORK_DIRECTORY]
// Requires FFmpeg, Chromium, npm dependencies, and the credited source photos.
import { mkdir, readFile, writeFile, mkdtemp, rm, access } from 'node:fs/promises';
import { spawn } from 'node:child_process';
import { once } from 'node:events';
import { tmpdir } from 'node:os';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { chromium } from 'playwright';
import { withPhoto } from '../lib/automation.mjs';

const repo = fileURLToPath(new URL('../', import.meta.url));
const sourceDir = process.argv[2];
if (!sourceDir) throw new Error('Pass a folder containing neon.jpg, portrait.jpg, and teton.jpg. See docs/demos/README.md.');
const keepWork = Boolean(process.argv[3]);
const work = keepWork ? path.resolve(process.argv[3]) : await mkdtemp(path.join(tmpdir(), 'emulsn-gifs-'));
const output = path.join(repo, 'docs/demos');
await mkdir(work, { recursive: true });
await mkdir(output, { recursive: true });
let executablePath = process.env.EMULSION_BROWSER;
if (!executablePath) {
  try { await access(chromium.executablePath()); } catch { executablePath = '/usr/bin/chromium'; }
}

const demos = [
  { id: 'halation-swipe', source: 'neon', before: 'halation-off', after: 'halation-on',
    title: 'Give bright lights a warm glow.', left: 'Before · Halation off', right: 'After · Halation on',
    note: 'Watch the white letters and the orange ring.', credit: 'Photo: Finn Hackshaw / CC0' },
  { id: 'lab-scanners-swipe', source: 'portrait', before: 'scanner-frontier', after: 'scanner-noritsu',
    title: 'One photo. Two lab scan looks.', left: 'Frontier look', right: 'Noritsu look',
    note: 'Compare the skin tones, reds, and deep blues.', credit: 'Photo: NASA / Public domain' },
  { id: 'golden-color-swipe', source: 'teton', before: 'color-original', after: 'color-golden',
    title: 'Turn everyday color into a film look.', left: 'Before · Original color', right: 'After · Golden 200',
    note: 'Watch the green trees and the blue water.', credit: 'Photo: NPS / Public domain' },
  { id: 'film-colors-swipe', source: 'teton', before: 'color-golden', after: 'color-cine',
    title: 'Find the color that fits your photo.', left: 'Golden 200', right: 'Cine 500T',
    note: 'Compare warm greens with cooler blues.', credit: 'Photo: NPS / Public domain' },
];

function run(command, args) {
  return new Promise((resolve, reject) => {
    const child = spawn(command, args, { stdio: ['ignore', 'ignore', 'pipe'] });
    let error = '';
    child.stderr.on('data', data => { error += data; });
    child.on('error', reject);
    child.on('close', code => code === 0 ? resolve() : reject(new Error(`${command} exited ${code}: ${error}`)));
  });
}

let browser;
try {
  await run('ffmpeg', ['-version']);
  // Read recipes through the public API. Every comparison changes only its stated effect.
  for (const source of new Set(demos.map(demo => demo.source))) {
    const variants = new Set(demos.filter(demo => demo.source === source).flatMap(demo => [demo.before, demo.after]));
    await withPhoto(path.join(sourceDir, `${source}.jpg`), { browser: executablePath, softwareGl: true }, async page => {
      for (const variant of variants) {
        const recipe = JSON.parse(await readFile(path.join(output, 'recipes', `${variant}.emulsion.json`), 'utf8'));
        const png = await page.evaluate(async recipe => {
          await Emulsion.applyRecipe(recipe);
          const { blob } = await Emulsion.render({ type: 'image/png', max: 1200 });
          const bytes = new Uint8Array(await blob.arrayBuffer());
          const parts = [];
          for (let i = 0; i < bytes.length; i += 32768) parts.push(String.fromCharCode(...bytes.subarray(i, i + 32768)));
          return btoa(parts.join(''));
        }, recipe);
        await writeFile(path.join(work, `${variant}.png`), Buffer.from(png, 'base64'));
      }
    });
  }

  browser = await chromium.launch({ executablePath, headless: true });
  const page = await browser.newPage();
  await page.route('**/*', route => route.abort());
  await page.setContent('<canvas width="960" height="852"></canvas>');
  const dataUrl = async filename => `data:image/png;base64,${(await readFile(filename)).toString('base64')}`;
  const logo = await dataUrl(path.join(repo, 'assets/emulsn-logo.png'));

  for (const [index, demo] of demos.entries()) {
    await page.evaluate(async ({ demo, index, images }) => {
      const load = src => new Promise((resolve, reject) => {
        const image = new Image(); image.onload = () => resolve(image); image.onerror = reject; image.src = src;
      });
      const [before, after, logo] = await Promise.all(images.map(load));
      const canvas = document.querySelector('canvas');
      const ctx = canvas.getContext('2d');
      const x = 24, y = 180, w = 912, h = 608;
      const ease = v => (1 - Math.cos(v * Math.PI)) / 2;
      const label = (text, align, active) => {
        ctx.font = '600 16px "DejaVu Sans", sans-serif';
        ctx.textAlign = align;
        ctx.fillStyle = active ? '#f4b866' : '#929298';
        ctx.fillText(text, align === 'left' ? x : x + w, 160);
      };
      window.drawFrame = frame => {
        // 1.8 s before, 1.8 s reveal, 1.8 s after, 1.8 s return. 20 fps.
        const amount = frame < 36 ? 0 : frame < 72 ? ease((frame - 36) / 35) : frame < 108 ? 1 : 1 - ease((frame - 108) / 35);
        const split = Math.round(x + w * (1 - amount));
        ctx.fillStyle = '#141416'; ctx.fillRect(0, 0, canvas.width, canvas.height);
        ctx.drawImage(logo, 18, 12, 60, 60);
        ctx.textAlign = 'left'; ctx.fillStyle = '#f3f1ed';
        ctx.font = '700 23px "DejaVu Sans", sans-serif'; ctx.fillText('EMULSN', 84, 49);
        ctx.textAlign = 'right'; ctx.fillStyle = '#c5c3c0';
        ctx.font = '16px "DejaVu Sans", sans-serif'; ctx.fillText('Make Your Photos Look Like Film', 936, 47);
        ctx.fillStyle = '#373739'; ctx.fillRect(24, 81, 912, 1);
        ctx.textAlign = 'left'; ctx.fillStyle = '#f3f1ed';
        ctx.font = '600 30px "DejaVu Sans", sans-serif'; ctx.fillText(demo.title, 24, 124);
        label(demo.left, 'left', amount < 1);
        label(demo.right, 'right', amount > 0);
        ctx.drawImage(before, x, y, w, h);
        ctx.save(); ctx.beginPath(); ctx.rect(split, y, x + w - split, h); ctx.clip();
        ctx.drawImage(after, x, y, w, h); ctx.restore();
        if (amount > 0.001 && amount < 0.999) {
          ctx.save(); ctx.beginPath(); ctx.rect(x, y, w, h); ctx.clip();
          ctx.fillStyle = '#f7d8a8'; ctx.fillRect(split - 1, y, 2, h);
          const cy = y + h / 2;
          ctx.fillStyle = '#171719'; ctx.strokeStyle = '#f7d8a8'; ctx.lineWidth = 2;
          ctx.beginPath(); ctx.arc(split, cy, 19, 0, Math.PI * 2); ctx.fill(); ctx.stroke();
          ctx.strokeStyle = '#f7d8a8'; ctx.lineWidth = 1.7;
          ctx.beginPath();
          ctx.moveTo(split - 5, cy - 5); ctx.lineTo(split - 10, cy); ctx.lineTo(split - 5, cy + 5);
          ctx.moveTo(split + 5, cy - 5); ctx.lineTo(split + 10, cy); ctx.lineTo(split + 5, cy + 5);
          ctx.stroke(); ctx.restore();
        }
        ctx.textAlign = 'left'; ctx.font = '16px "DejaVu Sans", sans-serif';
        ctx.fillStyle = '#d5d3cf'; ctx.fillText(demo.note, 24, 816);
        ctx.font = '12px "DejaVu Sans", sans-serif'; ctx.fillStyle = '#a6a4a1';
        ctx.fillText(demo.credit, 24, 838);
        ctx.textAlign = 'right'; ctx.fillText(`REAL EMULSN EDITS  /  0${index + 1}`, 936, 838);
        return canvas.toDataURL('image/png').split(',')[1];
      };
    }, { demo, index, images: [await dataUrl(path.join(work, `${demo.before}.png`)), await dataUrl(path.join(work, `${demo.after}.png`)), logo] });

    const video = path.join(work, `${demo.id}.mkv`);
    const encoder = spawn('ffmpeg', ['-hide_banner', '-loglevel', 'error', '-y', '-f', 'image2pipe', '-framerate', '20', '-i', '-', '-an', '-c:v', 'libx264rgb', '-crf', '0', '-preset', 'fast', video], { stdio: ['pipe', 'ignore', 'pipe'] });
    let encoderError = '';
    encoder.stderr.on('data', data => { encoderError += data; });
    const done = new Promise((resolve, reject) => {
      encoder.on('error', reject);
      encoder.stdin.on('error', reject);
      encoder.on('close', code => code === 0 ? resolve() : reject(new Error(`FFmpeg exited ${code}: ${encoderError}`)));
    });
    // Attach a handler immediately so a failed encoder cannot cause an unhandled rejection.
    done.catch(() => {});
    try {
      for (let frame = 0; frame < 144; frame++) {
        const bytes = Buffer.from(await page.evaluate(frame => window.drawFrame(frame), frame), 'base64');
        if ([0, 54, 72].includes(frame)) await writeFile(path.join(work, `${demo.id}-${frame}.png`), bytes);
        if (!encoder.stdin.write(bytes)) await Promise.race([once(encoder.stdin, 'drain'), done]);
      }
      encoder.stdin.end(); await done;
    } finally {
      if (encoder.exitCode === null) {
        encoder.stdin.destroy(); encoder.kill();
        await done.catch(() => {});
      }
    }
    // One shared palette keeps unmoving pixels stable throughout the swipe.
    await run('ffmpeg', ['-hide_banner', '-loglevel', 'error', '-y', '-i', video, '-filter_complex', '[0:v]split[a][b];[a]palettegen=stats_mode=full[p];[b][p]paletteuse=dither=bayer:bayer_scale=5', '-loop', '0', path.join(output, `${demo.id}.gif`)]);
    console.log(`Created docs/demos/${demo.id}.gif`);
  }
} finally {
  await browser?.close();
  if (!keepWork) await rm(work, { recursive: true, force: true });
}
