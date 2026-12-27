// Build a separate guest-only HTML preview from the same compiled React app.
// Run "node preview/build.cjs" from the project root after the frontend build.
const fs = require('node:fs');
const path = require('node:path');
const root = path.join(__dirname, '..', 'frontend', 'build');
const read = file => fs.readFileSync(path.join(root, file), 'utf8');
const data = (file, type) => 'data:' + type + ';base64,' + fs.readFileSync(file).toString('base64');
const logo = data(path.join(root, 'ShopTideLogo.svg'), 'image/svg+xml');
const products = require('./products.json').map((p, i) => ({
  ...p,
  imageUrl: p.imageUrl.startsWith('/images/') ? data(path.join(__dirname,'media',path.basename(p.imageUrl)), 'image/webp') : p.imageUrl,
  createdAt: new Date(Date.UTC(2026, 10, i + 1)).toISOString()
}));
const manifest = JSON.parse(read('asset-manifest.json')).files;
let js = read(manifest['main.js']).replace(/\/\/#[ ]sourceMappingURL=.*/g, '');
let css = read(manifest['main.css']).replace(/\/\*# sourceMappingURL=.*?\*\//g, '');
for (const name of fs.readdirSync(path.join(root,'static/media'))) {
  const url = 'static/media/' + name;
  const content = data(path.join(root,url), name.endsWith('.woff') ? 'font/woff' : 'image/webp');
  css = css.split('/' + url).join(content);
  const pattern = url.replace(/[.]/g, '\\.');
  js = js.replace(new RegExp('[a-zA-Z_$][\\w$]*\\.p\\+"'+pattern+'"','g'), () => JSON.stringify(content));
}
js = js.split('/ShopTideLogo.svg').join(logo);
if (js.includes('static/media/') || css.includes('static/media/')) throw Error('An asset still needs inlining.');
const license = read(manifest['main.js'] + '.LICENSE.txt') + '\n' + fs.readFileSync(path.join(__dirname,'../frontend/src/assets/OFL.txt'),'utf8');
const out = `<!doctype html>
<html lang="en-IN"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1">
<meta http-equiv="Content-Security-Policy" content="default-src 'none'; style-src 'unsafe-inline'; script-src 'unsafe-inline'; font-src data:; img-src data:; form-action 'none'">
<link rel="icon" href="${logo}"><title>ShopTide | Guest preview</title>
<style>${css}</style></head><body><div id="root"></div>
<script>window.__SHOP_PREVIEW__=${JSON.stringify(products).replace(/</g, '\\u003c')};</script>
<script>${js.replace(/<\/script/gi, '<\\/script')}</script>
<!-- ${license.replace(/--/g, '—')} --></body></html>`;
fs.writeFileSync(path.join(__dirname,'../ShopTide-Preview.html'), out);
