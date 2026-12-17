// Render review stills at given seconds, half size, without rendering the whole video.
// Usage (run from the remotion/ folder so its node_modules resolve):
//   node <skill>/scripts/stills.mjs <outdir> <sec> [sec...]
//   COMP=MyVideo node <skill>/scripts/stills.mjs ../out/stills 5 30 60 90
// COMP defaults to the first composition. Writes <outdir>/t<sec>.jpg.
import { createRequire } from 'module';
import path from 'path';

const require = createRequire(path.resolve('package.json'));
const { bundle } = require('@remotion/bundler');
const { renderStill, selectComposition, getCompositions } = require('@remotion/renderer');

const [out, ...secs] = process.argv.slice(2);
if (!out || !secs.length) {
  console.error('usage: node stills.mjs <outdir> <sec> [sec...]');
  process.exit(1);
}
const serveUrl = await bundle({ entryPoint: path.resolve('src/index.ts') });
const id = process.env.COMP || (await getCompositions(serveUrl))[0].id;
const comp = await selectComposition({ serveUrl, id });
for (const s of secs) {
  const frame = Math.min(comp.durationInFrames - 1, Math.round(parseFloat(s) * comp.fps));
  await renderStill({ composition: comp, serveUrl, output: path.join(out, `t${s}.jpg`), frame, imageFormat: 'jpeg', jpegQuality: 80, scale: 0.5 });
  console.log('still', s);
}
