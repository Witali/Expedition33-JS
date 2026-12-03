import fs from 'node:fs/promises';
import path from 'node:path';
import os from 'node:os';
import { fileURLToPath } from 'node:url';
import { spawnSync } from 'node:child_process';
import { createHash } from 'node:crypto';
import { Script } from 'node:vm';
import { minify } from 'terser';
import { Packer } from 'roadroller';
import { parse } from 'acorn';
import { consolidateStyles } from './styles.mjs';

const root = fileURLToPath(new URL('../', import.meta.url));
const limit = 13 * 1024;
const source = await fs.readFile(path.join(root, 'detailed/index.html'), 'utf8');
const css = consolidateStyles([...source.matchAll(/<style>([\s\S]*?)<\/style>/g)].map(m=>m[1]).join('\n'));
const scripts = [...source.matchAll(/<script>([\s\S]*?)<\/script>/g)];
if (scripts.length !== 1) throw new Error('Expected one inline game script.');
let body = source.match(/<body>([\s\S]*?)<script>/)?.[1];
if (!body) throw new Error('Game markup not found.');

// Keep the recovered compact sound/background policy. Models, UI and battle rules
// have one owner in detailed/index.html and are included without visual simplification.
const overrides = new Map();
let audioVariables;
for (const file of ['compact-audio.js', 'compact-scene.js']) {
  const variant = await fs.readFile(path.join(root, 'scripts', file), 'utf8');
  for (const node of parse(variant, { ecmaVersion: 'latest' }).body) {
    if (node.type === 'FunctionDeclaration') overrides.set(node.id.name, variant.slice(node.start, node.end));
    else if (node.type === 'VariableDeclaration') audioVariables = variant.slice(node.start, node.end);
    else throw new Error('Unexpected compact variant statement in ' + file);
  }
}
if (!audioVariables) throw new Error('Compact audio variables not found.');
const original = scripts[0][1];
const ast = parse(original, { ecmaVersion: 'latest' });
const statements = ast.body[0]?.expression?.callee?.body?.body;
if (!statements) throw new Error('Expected the standalone game closure.');
const replaced = new Set();
let compactScript = '(()=>{' + statements.map(node => {
  const code = original.slice(node.start, node.end);
  if (node.type === 'FunctionDeclaration') {
    if (overrides.has(node.id.name)) { replaced.add(node.id.name); return overrides.get(node.id.name); }
    if (['stopTrack', 'syncTrackPlayback', 'setTrackLabel'].includes(node.id.name)) return '';
  }
  if (node.type === 'VariableDeclaration' && node.declarations.some(d => d.id.name === 'audio')) return audioVariables;
  if (node.type === 'ForStatement' && /(?:petals|flowers)\.push\(/.test(code)) return '';
  if (/^(?:trackBtn|trackInput)(?:=|\.)/.test(code)) return '';
  if (code.startsWith('sb.onclick=')) return "sb.onclick=()=>{soundOn=!soundOn;sb.textContent=soundOn?'♫ EVERY STEP':'♫ SOUND: OFF';if(soundOn)initAudio()};";
  return code;
}).join('\n') + '})();';
if (replaced.size !== overrides.size) throw new Error('An expected compact override was not applied.');
// Rewrite only parsed record fields; similarly named platform APIs stay intact.
const edits = [];
function visit(node) {
  if (!node || typeof node !== 'object') return;
  if (node.type === 'Property' && !node.computed && node.key.type === 'Identifier' && ['max', 'type', 'start', 'name'].includes(node.key.name)) {
    edits.push({ start: node.key.start, end: node.key.end, text: '_' + node.key.name });
  }
  if (node.type === 'MemberExpression' && !node.computed) {
    const field = node.property.name, owner = node.object.name;
    if (field === 'max' && owner !== 'Math' || field === 'type' && ['attack', 'a'].includes(owner) || field === 'start' && owner === 'attack' || field === 'name') {
      edits.push({ start: node.property.start, end: node.property.end, text: '_' + field });
    }
  }
  // Compact colors use four bits/channel; model geometry stays identical.
  if (node.type === 'Literal' && typeof node.value === 'string' && /^#[0-9a-f]{6}(?:[0-9a-f]{2})?$/i.test(node.value)) {
    const hex = node.value.slice(1).match(/../g).map(c => Math.round(parseInt(c, 16) / 17).toString(16)).join('');
    edits.push({ start: node.start, end: node.end, text: JSON.stringify('#' + hex) });
  }
  for (const value of Object.values(node)) {
    if (Array.isArray(value)) value.forEach(visit);
    else if (value && typeof value === 'object') visit(value);
  }
}
visit(parse(compactScript, { ecmaVersion: 'latest' }));
for (const edit of edits.sort((a, b) => b.start - a.start)) compactScript = compactScript.slice(0, edit.start) + edit.text + compactScript.slice(edit.end);

body = body.replace(/<button\b[^>]*id="music"[\s\S]*?<\/button>/, '')
  .replace(/<input\b[^>]*id="musicfile"[^>]*>/, '')
  .replace(/<div class="brand">[\s\S]*?<\/div>/, '')
  .replace(/<span class="tagline">[\s\S]*?<\/span>/, '')
  .replace(/(<button data-slot="[0-3]">)[\s\S]*?<\/button>/g, '$1</button>');

// Pack markup and CSS together with the game, preserving the same renderer and rules.
const markup = '<style>' + css.trim() + '</style>' + body.replace(/<!--[\s\S]*?-->/g, '').trim();
const payload = 'document.body.innerHTML=' + JSON.stringify(markup) + ';' + compactScript;
const { code } = await minify(payload, {
  ecma: 2020,
  toplevel: true,
  compress: { passes: 3 },
  mangle: {
    toplevel: true,
    properties: { regex: /^(?:_max|_type|_start|_name|color|size|col|sz|at|vx|vy|ctrl|spd|hp|ap|abbr|hero|skill|impact|resolved|targets|defended|defendAt|allParry|aoe|swish|done|hits|index|life|grav|spin|hot)$/ }
  },
  format: { comments: false, ascii_only: true }
});
new Script(code);

const options = JSON.parse(await fs.readFile(path.join(root, 'scripts/roadroller-options.json'), 'utf8'));
const packer = new Packer([{ data: code, type: 'js', action: 'eval' }], options);
console.log('Packing compact payload...');
const optimization = process.argv.includes('--optimize') ? await packer.optimize(2) : { best: options };
const { firstLine, secondLine } = packer.makeDecoder();
const packed = firstLine + secondLine;
// Execute the decoder in an isolated context, capturing eval instead of running the game.
let decoded;
new Script(packed).runInNewContext({ eval: value => { decoded = value; } }, { timeout: 10000 });
// Roadroller normalizes inter-token whitespace; compare parsed program structure.
const syntax = js => JSON.stringify(parse(js, { ecmaVersion: 'latest' }), (key, value) => ['start', 'end', 'raw'].includes(key) ? undefined : value);
if (typeof decoded !== 'string' || syntax(decoded) !== syntax(code)) throw new Error('Packed JavaScript round-trip mismatch.');

const header = '<!doctype html><html lang="en"><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1,viewport-fit=cover"><title>Expedition 33</title><body><script>';
const page = js => header + js.replace(/<\/script/gi, '<\\/script') + '</script></body></html>';
const dist = path.join(root, 'dist');
await fs.mkdir(dist, { recursive: true });
const work = await fs.mkdtemp(path.join(os.tmpdir(), 'exp33-build-'));
const entry = path.join(work, 'index.html');
const sevenZip = process.env.SEVENZIP || (process.platform === 'win32' ? 'C:/Program Files/7-Zip/7z.exe' : '7z');
const results = [];
try {
  for (const [name, js] of [['minified', code], ['packed', packed]]) {
    const html = page(js);
    await fs.writeFile(entry, html);
    const stamp = new Date('2020-01-01T00:00:00Z');
    await fs.utimes(entry, stamp, stamp);
    const archive = path.join(work, name + '.zip');
    const zip = spawnSync(sevenZip, ['a', '-tzip', '-mm=Deflate', '-mx=9', '-mfb=258', '-mpass=15', archive, 'index.html'], { cwd: work, encoding: 'utf8' });
    if (zip.status !== 0) throw new Error('7-Zip compression failed: ' + (zip.error?.message || zip.stderr || zip.stdout));
    const bytes = await fs.readFile(archive);
    const check = spawnSync(sevenZip, ['x', '-so', archive, 'index.html'], { maxBuffer: 2 ** 20 });
    if (check.status !== 0 || !check.stdout.equals(Buffer.from(html))) throw new Error('ZIP round-trip mismatch.');
    results.push({ name, html, bytes });
    console.log(name + ': ' + bytes.length + ' ZIP bytes; ' + Buffer.byteLength(html) + ' HTML bytes');
    await fs.unlink(archive);
  }
} finally {
  // Only remove files created by this invocation, then the now-empty temporary directory.
  for (const name of ['index.html', 'minified.zip', 'packed.zip']) {
    await fs.unlink(path.join(work, name)).catch(e => { if (e.code !== 'ENOENT') throw e; });
  }
  await fs.rmdir(work);
}
results.sort((a, b) => a.bytes.length - b.bytes.length);
const best = results[0];
if (best.bytes.length > limit) throw new Error('Size budget exceeded: ' + best.bytes.length + ' > ' + limit + '. Existing compact build was preserved.');
await fs.writeFile(path.join(root, 'compact/index.html'), best.html);
await fs.writeFile(path.join(dist, 'expedition33-13k.zip'), best.bytes);
const report = {
  limitBytes: limit,
  zipBytes: best.bytes.length,
  remainingBytes: limit - best.bytes.length,
  htmlBytes: Buffer.byteLength(best.html),
  selected: best.name,
  sha256: createHash('sha256').update(best.bytes).digest('hex'),
  candidates: results.map(r => ({ name: r.name, zipBytes: r.bytes.length })),
  parameters: optimization.best
};
await fs.writeFile(path.join(dist, 'build-report.json'), JSON.stringify(report, null, 2) + '\n');
console.log('PASS: ' + best.bytes.length + '/' + limit + ' ZIP bytes (' + report.remainingBytes + ' free).');
