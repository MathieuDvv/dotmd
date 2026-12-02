#!/usr/bin/env node
// Local preview server for the site. Zero dependencies. Run: node scripts/serve.mjs [port]
import { createServer } from 'node:http';
import { readFile } from 'node:fs/promises';
import { join, extname, normalize, dirname } from 'node:path';
import { fileURLToPath } from 'node:url';

const root = join(dirname(fileURLToPath(import.meta.url)), '..');
const port = +process.env.PORT || +process.argv[2] || 4173;
const TYPES = { '.html': 'text/html', '.css': 'text/css', '.js': 'text/javascript', '.json': 'application/json', '.md': 'text/markdown; charset=utf-8', '.svg': 'image/svg+xml', '.zip': 'application/zip', '.png': 'image/png', '.jpg': 'image/jpeg', '.gif': 'image/gif' };
createServer(async (req, res) => {
  const path = normalize(decodeURIComponent(new URL(req.url, 'http://x').pathname)).replace(/^(\.\.[/\\])+/, '');
  const file = join(root, path.endsWith('/') ? path + 'index.html' : path);
  if (!file.startsWith(root)) { res.writeHead(403).end(); return; }
  try { const body = await readFile(file); res.writeHead(200, { 'content-type': (TYPES[extname(file)] || 'application/octet-stream') + (/^text|json/.test(TYPES[extname(file)] || '') && !/charset/.test(TYPES[extname(file)]) ? '; charset=utf-8' : '') }).end(body); }
  catch { res.writeHead(404).end('Not found'); }
}).listen(port, () => console.log(`dotmd on http://localhost:${port}`));
