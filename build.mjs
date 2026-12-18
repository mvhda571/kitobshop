import { build } from 'esbuild';
import { cpSync, mkdirSync } from 'node:fs';

mkdirSync('dist', { recursive: true });
await build({
  entryPoints: ['src/web.js'],
  bundle: true,
  minify: true,
  platform: 'browser',
  target: 'es2020',
  outfile: 'dist/app.js',
});
cpSync('public', 'dist', { recursive: true });
console.log('Build tayyor: dist/');
