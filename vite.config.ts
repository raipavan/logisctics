import fs from 'node:fs';
import path from 'node:path';
import { defineConfig, type Plugin } from 'vite';
import react from '@vitejs/plugin-react';

function ssrHtmlPlugin(): Plugin {
  return {
    name: 'plexeusdesk-ssr-html',
    configureServer(server) {
      server.middlewares.use(async (req, res, next) => {
        const url = req.originalUrl || '/';
        const cleanPath = url.split('?')[0];
        if (cleanPath !== '/' && cleanPath !== '/index.html') return next();
        try {
          const templatePath = path.resolve(process.cwd(), 'index.html');
          let template = fs.readFileSync(templatePath, 'utf-8');
          template = await server.transformIndexHtml(url, template);
          const { render } = await server.ssrLoadModule('/src/entry-server.tsx');
          const appHtml: string = render();
          const html = template.replace('<!--app-html-->', appHtml);
          res.statusCode = 200;
          res.setHeader('Content-Type', 'text/html; charset=utf-8');
          res.end(html);
        } catch (err) {
          server.ssrFixStacktrace(err as Error);
          next(err);
        }
      });
    },
  };
}

export default defineConfig({
  plugins: [react(), ssrHtmlPlugin()],
  build: {
    outDir: 'build',
    assetsDir: '_app',
    emptyOutDir: true,
  },
});
