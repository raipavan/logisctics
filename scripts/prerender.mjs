import fs from 'node:fs';
import path from 'node:path';
import { build } from 'vite';
import { pathToFileURL } from 'node:url';

const root = process.cwd();

await build({
  configFile: path.resolve(root, 'vite.config.ts'),
  logLevel: 'warn',
  build: {
    ssr: 'src/entry-server.tsx',
    outDir: 'dist-ssr',
    emptyOutDir: true,
  },
});

const ssrEntry = pathToFileURL(path.resolve(root, 'dist-ssr/entry-server.js')).href;
const { render } = await import(ssrEntry);
const appHtml = render();

const distHtmlPath = path.resolve(root, 'build/index.html');
let html = fs.readFileSync(distHtmlPath, 'utf-8');
html = html.replace('<!--app-html-->', appHtml);
fs.writeFileSync(distHtmlPath, html, 'utf-8');

fs.rmSync(path.resolve(root, 'dist-ssr'), { recursive: true, force: true });
console.log('Prerendered build/index.html successfully.');
