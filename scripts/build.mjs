import { readFile, writeFile, mkdir, rm } from 'node:fs/promises';
import { fileURLToPath } from 'node:url';
import { join, dirname } from 'node:path';
import vm from 'node:vm';
const root = fileURLToPath(new URL('../', import.meta.url));
const read = p => readFile(join(root,p), 'utf8');
const config = JSON.parse(await read('build.config.json'));
const css = await Promise.all(config.styles.map(read));
const js = (await Promise.all(config.app.map(read))).join('');
const vendor = await read(config.vendor);
new vm.Script(js, {filename:'app.js'});
new vm.Script(vendor, {filename:'acorn.js'});
let html = await read('src/index.html');
// Only the explicitly named local view partials are expanded.
for (const match of [...html.matchAll(/<!-- BRUT:VIEW ([a-z-]+) -->\n/g)]) {
  const partial = await read(`src/views/${match[1]}.html`);
  html = html.replace(match[0], () => partial);
}
const dist = join(root,'dist');
await rm(dist,{recursive:true,force:true});
async function put(p,data){const dest=join(dist,p);await mkdir(dirname(dest),{recursive:true});await writeFile(dest,data);}
const web = html.replace('<!-- BRUT:STYLES -->',()=>config.styles.map(p=>`<link rel="stylesheet" href="styles/${p.split('/').pop()}">`).join('\n'))
 .replace('<!-- BRUT:SCRIPTS -->',()=>'<script src="vendor/acorn.js"></script>\n<script src="app.js"></script>');
await put('index.html',web);
await put('app.js',js);
await put('vendor/acorn.js',vendor);
for(let i=0;i<css.length;i++)await put(`styles/${config.styles[i].split('/').pop()}`,css[i]);
const logo = await readFile(join(root,config.logo));
await put('assets/brut-logo.webp',logo);
// Portable build retains the original byte-identical logo and embedded dependencies.
const portable=html.replace('<!-- BRUT:STYLES -->',()=>css.map(s=>`<style>${s}</style>`).join('\n'))
 .replace('assets/brut-logo.webp',()=>`data:image/webp;base64,${logo.toString('base64')}`)
 .replace('<!-- BRUT:SCRIPTS -->',()=>`<script>${vendor}</script>\n<script>${js}</script>`);
await put('Brut-portable.html',portable);
console.log(`Built ${config.app.length} source files → dist/index.html and dist/Brut-portable.html`);
