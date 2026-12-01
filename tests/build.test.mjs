import {test} from 'node:test';
import assert from 'node:assert/strict';
import {readFile} from 'node:fs/promises';
import vm from 'node:vm';
const read=p=>readFile(new URL('../'+p,import.meta.url),'utf8');
const manifest=JSON.parse(await read('build.config.json'));
test('all source files concatenate in manifest order without modification',async()=>{
 const expected=(await Promise.all(manifest.app.map(read))).join('');
 const output=await read('dist/app.js');assert.equal(output,expected);assert.doesNotThrow(()=>new vm.Script(output));
});
test('static HTML references local assets; portable has no build markers',async()=>{
 const html=await read('dist/index.html'), portable=await read('dist/Brut-portable.html');
 for(const source of [html,portable]){assert.ok(!source.includes('<!-- BRUT:'));assert.match(source,/id="view-about"/);assert.match(source,/id="view-preview"/);}
 assert.match(html,/src="vendor\/acorn\.js"/);assert.match(html,/src="app\.js"/);assert.match(html,/src="assets\/brut-logo\.webp"/);
 assert.match(portable,/data:image\/webp;base64,/);assert.ok(!portable.includes('<script src="app.js"></script>'));
});
test('all static assets exist and vendor is unmodified',async()=>{
 for(const p of manifest.styles)assert.equal(await read(p),await read('dist/styles/'+p.split('/').pop()));
 assert.equal(await read(manifest.vendor),await read('dist/vendor/acorn.js'));
 assert.deepEqual(await readFile(new URL('../'+manifest.logo,import.meta.url)),await readFile(new URL('../dist/assets/brut-logo.webp',import.meta.url)));
});
