import esbuild from 'esbuild';
import fs from 'fs';
import path from 'path';
import { fileURLToPath } from 'url';

const root = path.dirname(fileURLToPath(import.meta.url));
await esbuild.build({
  entryPoints: [path.join(root, 'js/app.js')],
  bundle: true,
  format: 'iife',
  target: 'es2020',
  minify: true,
  legalComments: 'none',
  alias: { three: path.join(root, 'vendor/three.module.js') },
  outfile: path.join(root, 'js/bundle.js'),
  logLevel: 'info',
});
const css = fs.readFileSync(path.join(root, 'css/main.css'), 'utf8');
const js = fs.readFileSync(path.join(root, 'js/bundle.js'), 'utf8');
let html = fs.readFileSync(path.join(root, 'index.template.html'), 'utf8');
html = html.replace('<!--INLINE_CSS-->', () => `<style>\n${css}\n</style>`);
html = html.replace('<!--INLINE_JS-->', () => `<script>\n${js}\n</script>`);
fs.writeFileSync(path.join(root, 'index.html'), html);
console.log('index.html self-contained:', (html.length / 1024).toFixed(0), 'KB');fs.mkdirSync(path.join(root,'public'),{recursive:true});
fs.copyFileSync(path.join(root,'index.html'),path.join(root,'public','index.html'));
