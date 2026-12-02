#!/usr/bin/env node
// Builds the catalog, standalone technical guides, Markdown collection, and download bundles.
// Zero dependencies. Run: node scripts/build.mjs
import { readdir, readFile, writeFile, mkdir, access } from 'node:fs/promises';
import { join, relative, dirname, sep } from 'node:path';
import { fileURLToPath } from 'node:url';
import { createHash } from 'node:crypto';
import '../assets/md.js';

const root = join(dirname(fileURLToPath(import.meta.url)), '..');
const ORDER = ['agents', 'design', 'components', 'platform', 'writing'];
const FEATURED = 'house-style';
const SITE_URL = 'https://mathieudvv.github.io/dotmd/';
const GITHUB = 'https://github.com/MathieuDvv/';
// Public repository each component comes from. Soma has no public repo; Onbun's source is private, so it links to its releases repo.
const REPOS = {
  Peek: ['agents-popover', 'command-bar', 'dither', 'liquid-metal', 'metal-nav', 'new-tab', 'notch', 'page-color', 'pass-card'],
  loocal: ['composer-trays', 'destination-bar', 'errand-bots', 'live-activity', 'model-selector', 'personas', 'tool-capsules', 'voice-mode'],
  Midna: ['midna-desktop'],
  'WinMore-releases': ['island', 'onbun-kit'],
};
const REPO_OF = Object.fromEntries(Object.entries(REPOS).flatMap(([repo, names]) => names.map(name => [name, GITHUB + repo])));
const { render, esc } = globalThis.DotMD;
const ASSET_SETS = {
  'errand-bots': 'loocal-agents',
  'live-activity': 'loocal',
  personas: 'loocal-agents',
  'tool-capsules': 'loocal-islands',
};

async function walk(dir) {
  const out = [];
  for (const e of await readdir(dir, { withFileTypes: true })) {
    const p = join(dir, e.name);
    if (e.isDirectory()) out.push(...await walk(p));
    else if (e.name.endsWith('.md')) out.push(p);
  }
  return out;
}

function parse(text) {
  const m = text.match(/^---\n([\s\S]*?)\n---\n?/);
  const meta = {};
  if (m) for (const line of m[1].split('\n')) {
    const i = line.indexOf(':');
    if (i > 0) meta[line.slice(0, i).trim()] = line.slice(i + 1).trim();
  }
  const body = m ? text.slice(m[0].length) : text;
  const title = (body.match(/^# (.+)$/m) || [])[1] || meta.name;
  return { meta, body, title };
}

function guidePage(entry) {
  const title = esc(entry.title);
  const assets = ASSET_SETS[entry.name];
  return `<!doctype html>
<html lang="en">
<head>
  <meta charset="utf-8">
  <meta name="viewport" content="width=device-width, initial-scale=1">
  <meta name="robots" content="noindex">
  <meta name="description" content="${esc(entry.description)}">
  <title>${title} · Technical guide · dot.md</title>
  <script src="../../assets/theme.js"></script>
  <link rel="icon" href="../../assets/favicon.svg" type="image/svg+xml">
  <link rel="stylesheet" href="../../assets/site.css">
  <link rel="alternate" type="text/markdown" href="../../${esc(entry.path)}">
</head>
<body>
  <main class="technical">
    <nav aria-label="Guide links">
      <a href="../../#/${entry.name}">← ${title} preview</a>
      ${assets ? `<a href="../../#/icons/${assets}">Icon assets</a>` : ''}
      <a href="../../${esc(entry.path)}">Markdown</a>
    </nav>
    <article class="md">
${render(entry.text)}
    </article>
  </main>
</body>
</html>
`;
}

// ── Minimal store-only ZIP writer ───────────────────────────────────────────
const CRC = new Uint32Array(256).map((_, n) => { let c = n; for (let k = 0; k < 8; k++) c = c & 1 ? 0xedb88320 ^ (c >>> 1) : c >>> 1; return c >>> 0; });
const crc32 = buf => { let c = 0xffffffff; for (const b of buf) c = CRC[(c ^ b) & 0xff] ^ (c >>> 8); return (c ^ 0xffffffff) >>> 0; };
function zip(files) {
  const parts = [], central = []; let offset = 0;
  const time = 0, date = ((2026 - 1980) << 9) | (1 << 5) | 1;
  for (const { name, data } of files) {
    const n = Buffer.from(name), crc = crc32(data);
    const local = Buffer.alloc(30); local.writeUInt32LE(0x04034b50, 0); local.writeUInt16LE(20, 4); local.writeUInt16LE(0x0800, 6);
    local.writeUInt16LE(0, 8); local.writeUInt16LE(time, 10); local.writeUInt16LE(date, 12); local.writeUInt32LE(crc, 14);
    local.writeUInt32LE(data.length, 18); local.writeUInt32LE(data.length, 22); local.writeUInt16LE(n.length, 26); local.writeUInt16LE(0, 28);
    parts.push(local, n, data);
    const c = Buffer.alloc(46); c.writeUInt32LE(0x02014b50, 0); c.writeUInt16LE(20, 4); c.writeUInt16LE(20, 6); c.writeUInt16LE(0x0800, 8);
    c.writeUInt16LE(0, 10); c.writeUInt16LE(time, 12); c.writeUInt16LE(date, 14); c.writeUInt32LE(crc, 16); c.writeUInt32LE(data.length, 20);
    c.writeUInt32LE(data.length, 24); c.writeUInt16LE(n.length, 28); c.writeUInt32LE(offset, 42);
    central.push(c, n);
    offset += 30 + n.length + data.length;
  }
  const cd = Buffer.concat(central), end = Buffer.alloc(22);
  end.writeUInt32LE(0x06054b50, 0); end.writeUInt16LE(files.length, 8); end.writeUInt16LE(files.length, 10);
  end.writeUInt32LE(cd.length, 12); end.writeUInt32LE(offset, 16);
  return Buffer.concat([...parts, cd, end]);
}

// ── Build ───────────────────────────────────────────────────────────────────
const files = await walk(join(root, 'md'));
const previews = JSON.parse(await readFile(join(root, 'previews/previews.json'), 'utf8'));
const entries = [];
for (const file of files) {
  const text = await readFile(file, 'utf8');
  const { meta, title } = parse(text);
  const path = relative(root, file).split(sep).join('/');
  const category = path.split('/')[1];
  if (!/^[a-z0-9]+(?:-[a-z0-9]+)*$/.test(meta.name || '') || !meta.description) {
    throw new Error(`${path}: frontmatter needs a URL-safe name and a description`);
  }
  entries.push({
    name: meta.name, title, description: meta.description, category, path, guide: `dist/guides/${meta.name}.html`,
    lines: text.split('\n').length, bytes: Buffer.byteLength(text),
    featured: meta.name === FEATURED, repo: REPO_OF[meta.name], previews: previews[meta.name] || [], text,
  });
}
const names = new Set();
for (const e of entries) { if (names.has(e.name)) throw new Error(`duplicate name ${e.name}`); names.add(e.name); }
for (const name of Object.keys(REPO_OF)) if (!names.has(name)) throw new Error(`REPOS refer to unknown guide ${name}`);
for (const [name, shots] of Object.entries(previews)) {
  if (!names.has(name)) throw new Error(`previews refer to unknown guide ${name}`);
  for (const shot of shots) {
    try { await access(join(root, shot.src)); }
    catch { throw new Error(`${name}: missing preview ${shot.src}`); }
  }
}
// Within a category, the foundations come first; anything new falls in alphabetically after them.
const FIRST = ['house-style', 'agent-rules', 'oled', 'paper', 'type', 'motion', 'notch', 'island', 'destination-bar', 'model-selector', 'errand-bots', 'tool-capsules', 'command-bar', 'agents-popover', 'liquid-metal', 'dither', 'ascii-field', 'pass-card', 'voice', 'readme'];
const rank = n => (FIRST.indexOf(n) + 1 || 999);
entries.sort((a, b) => ORDER.indexOf(a.category) - ORDER.indexOf(b.category) || rank(a.name) - rank(b.name) || a.name.localeCompare(b.name));

await mkdir(join(root, 'dist/guides'), { recursive: true });
await Promise.all(entries.map(entry => writeFile(join(root, entry.guide), guidePage(entry))));
const manifest = { generated: new Date().toISOString().slice(0, 10), count: entries.length, categories: ORDER.filter(c => entries.some(e => e.category === c)),
  files: entries.map(({ text, ...e }) => e) };
await writeFile(join(root, 'dist/index.json'), JSON.stringify(manifest, null, 2) + '\n');

const all = ['# dotmd: the whole library\n', ...entries.map(e => `\n\n<!-- ${e.path} -->\n\n` + parse(e.text).body.trim().replaceAll('](../../', '](../'))].join('') + '\n';
await writeFile(join(root, 'dist/all.md'), all);

await writeFile(join(root, 'dist/dotmd-skills.zip'), zip(entries.map(e => ({ name: `${e.name}/SKILL.md`, data: Buffer.from(e.text.replaceAll('](../../', `](${SITE_URL}`)) }))));

// ── SVG icons and PNG artwork → dist/icons.json and dist/dotmd-icons.zip ──────
const sets = JSON.parse(await readFile(join(root, 'icons/sets.json'), 'utf8'));
const iconFiles = [];
for (const set of sets) {
  const extension = set.format === 'png' ? '.png' : '.svg';
  const names = (await readdir(join(root, 'icons', set.id))).filter(n => n.endsWith(extension)).sort();
  set.icons = [];
  for (const n of names) {
    const data = await readFile(join(root, 'icons', set.id, n));
    set.icons.push({ name: n.slice(0, -4), path: `icons/${set.id}/${n}`, bytes: data.length });
    iconFiles.push({ name: `${set.id}/${n}`, data });
  }
}
await writeFile(join(root, 'dist/icons.json'), JSON.stringify({ count: iconFiles.length, sets }, null, 2) + '\n');
await writeFile(join(root, 'dist/dotmd-icons.zip'), zip(iconFiles));
console.log(`built ${iconFiles.length} icon assets → dist/icons.json, dist/dotmd-icons.zip`);
console.log(`built ${entries.length} guides → dist/guides, dist/index.json, dist/all.md, dist/dotmd-skills.zip`);

// Version asset URLs by content so Pages' 10-minute cache never pairs new HTML with old scripts.
const versions = {};
for (const name of ['theme.js', 'md.js', 'dot.js', 'app.js', 'site.css']) {
  versions[name] = createHash('sha1').update(await readFile(join(root, 'assets', name))).digest('hex').slice(0, 8);
}
const stamp = html => html.replace(/(assets\/)(theme\.js|md\.js|dot\.js|app\.js|site\.css)(\?v=\w+)?(?=")/g, (_, dir, name) => `${dir}${name}?v=${versions[name]}`);
const indexPath = join(root, 'index.html');
await writeFile(indexPath, stamp(await readFile(indexPath, 'utf8')));
await Promise.all(entries.map(async entry => writeFile(join(root, entry.guide), stamp(await readFile(join(root, entry.guide), 'utf8')))));
