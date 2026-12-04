// Renders report/index.html to an MP4 frame by frame: the same layout as the
// page (player, captions, timeline, results panel), for places that only take
// a video, such as a pull request. Run through `e2e_report.py export`, which
// installs Playwright and passes its folder in E2E_PLAYWRIGHT_DIR.
//
// node export_video.mjs <report dir> <out.mp4> <fps> <width> <height> <scale>

import { spawn } from 'node:child_process';
import { readFile } from 'node:fs/promises';
import { createRequire } from 'node:module';
import path from 'node:path';

const [dir, out, fps, width, height, scale] = process.argv.slice(2);
const { chromium } = createRequire(path.join(process.env.E2E_PLAYWRIGHT_DIR, '/'))('playwright');

const ORIGIN = 'http://report.local/';
const TYPES = { '.html': 'text/html', '.mp4': 'video/mp4', '.png': 'image/png', '.json': 'application/json' };

const browser = await chromium.launch();
try {
  const page = await browser.newPage({
    viewport: { width: Number(width), height: Number(height) },
    deviceScaleFactor: Number(scale),
  });
  // Serve the report folder under a fake origin so the page's fetch of
  // video.mp4 works without a local server.
  await page.route(`${ORIGIN}**`, async (route) => {
    const rel = decodeURIComponent(new URL(route.request().url()).pathname.slice(1));
    try {
      const body = await readFile(path.join(dir, rel));
      await route.fulfill({ body, contentType: TYPES[path.extname(rel)] });
    } catch {
      await route.fulfill({ status: 404 });
    }
  });
  await page.goto(`${ORIGIN}index.html?export`);
  await page.waitForFunction(() => document.getElementById('video').readyState >= 2);
  const duration = await page.evaluate(() => document.getElementById('video').duration);
  const frames = Math.ceil(duration * Number(fps));

  const ffmpeg = spawn('ffmpeg', [
    '-y', '-loglevel', 'error', '-f', 'image2pipe', '-framerate', fps, '-i', '-',
    '-vf', 'pad=ceil(iw/2)*2:ceil(ih/2)*2',
    '-c:v', 'libx264', '-pix_fmt', 'yuv420p', '-crf', '20', '-preset', 'medium',
    '-movflags', '+faststart', out,
  ], { stdio: ['pipe', 'inherit', 'inherit'] });
  const finished = new Promise((resolve, reject) =>
    ffmpeg.on('close', (code) => (code === 0 ? resolve() : reject(new Error(`ffmpeg exited with ${code}`)))));

  for (let i = 0; i < frames; i++) {
    // Seek the paused video, then wait two frames so the page's own render
    // loop has drawn the caption, timeline and panel for this time.
    await page.evaluate((t) => new Promise((resolve) => {
      const video = document.getElementById('video');
      const drawn = () => requestAnimationFrame(() => requestAnimationFrame(resolve));
      if (Math.abs(video.currentTime - t) < 1e-4) return drawn();
      video.addEventListener('seeked', drawn, { once: true });
      video.currentTime = t;
    }), Math.min(i / Number(fps), duration - 0.001));
    const frame = await page.screenshot({ type: 'jpeg', quality: 92 });
    if (!ffmpeg.stdin.write(frame)) {
      await new Promise((resolve) => ffmpeg.stdin.once('drain', resolve));
    }
    if (i % (Number(fps) * 10) === 0) process.stderr.write(`  ${Math.round((i / frames) * 100)}%\n`);
  }
  ffmpeg.stdin.end();
  await finished;
} finally {
  await browser.close();
}
