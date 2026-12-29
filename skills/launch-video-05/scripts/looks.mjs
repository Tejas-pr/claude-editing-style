// looks.mjs <film> <out.jpg> <columns> <second,second,...|from:to:step>: chosen moments of a film as one sheet, from one bundle. Four at a time.
import { bundle } from '@remotion/bundler'; import { openBrowser, renderStill, selectComposition } from '@remotion/renderer';
import { mkdtempSync, rmSync } from 'node:fs'; import { spawnSync } from 'node:child_process'; import path from 'node:path'; import os from 'node:os';
const [film, out, cols, list] = process.argv.slice(2);
const times = list.includes(':') ? (([a, b, s]) => Array.from({ length: Math.floor((b - a) / s + 1e-6) + 1 }, (_, i) => a + i * s))(list.split(':').map(Number)) : list.split(',').map(Number);
const dir = mkdtempSync(path.join(os.tmpdir(), 'looks-')); const serveUrl = await bundle({ entryPoint: path.resolve('src/index.ts') });
const browser = await openBrowser('chrome'); const composition = await selectComposition({ serveUrl, id: film, puppeteerInstance: browser }); let n = 0;
await Promise.all([0, 1, 2, 3].map(async () => { while (n < times.length) { const i = n++; await renderStill({ composition, serveUrl, puppeteerInstance: browser, frame: Math.min(composition.durationInFrames - 1, Math.round(times[i] * composition.fps)), output: path.join(dir, `${String(i).padStart(3, '0')}.jpeg`), imageFormat: 'jpeg', scale: 1 / 3 }); } }));
await browser.close({ silent: true }); spawnSync('ffmpeg', ['-v', 'error', '-y', '-i', path.join(dir, '%03d.jpeg'), '-vf', `tile=${cols}x${Math.ceil(times.length / cols)}:padding=4`, '-frames:v', '1', '-q:v', '3', out], { stdio: 'inherit' });
rmSync(dir, { recursive: true }); rmSync(serveUrl, { recursive: true, force: true }); console.log(out, times.length);
