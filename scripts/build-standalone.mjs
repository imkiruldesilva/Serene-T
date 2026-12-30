import fs from 'node:fs';
import path from 'node:path';
import { build } from 'esbuild';

const rootDir = path.resolve(import.meta.dirname, '..');
const outDir = path.join(rootDir, 'public', 'standalone');
const distDir = path.join(rootDir, 'dist');
const distOutDir = path.join(distDir, 'standalone');

fs.mkdirSync(outDir, { recursive: true });

await build({
  entryPoints: [path.join(rootDir, 'src', 'main.jsx')],
  outfile: path.join(outDir, 'serene.js'),
  bundle: true,
  minify: true,
  format: 'iife',
  jsx: 'automatic',
  loader: {
    '.js': 'jsx',
    '.jsx': 'jsx',
    '.css': 'css',
  },
  define: {
    'process.env.NODE_ENV': '"production"',
  },
});

if (fs.existsSync(distDir)) {
  fs.mkdirSync(distOutDir, { recursive: true });
  for (const file of fs.readdirSync(outDir)) {
    fs.copyFileSync(path.join(outDir, file), path.join(distOutDir, file));
  }

  const distHtmlPath = path.join(distDir, 'index.html');
  if (fs.existsSync(distHtmlPath)) {
    let html = fs.readFileSync(distHtmlPath, 'utf8');
    if (!html.includes('__SERENE_IN_DIST__')) {
      html = html.replace(
        '<head>',
        '<head>\n    <script>window.__SERENE_IN_DIST__ = true;</script>'
      );
    }
    fs.writeFileSync(distHtmlPath, html, 'utf8');
  }
}

console.log('Built standalone IIFE bundle in public/standalone/ and dist/standalone/');
