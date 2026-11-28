import {readFile} from 'node:fs/promises';
import {build} from 'esbuild';
const assets={};
for (const name of ['index.html','app.css','ui.js']) {
  assets[name]=await readFile(new URL('../ui/'+name,import.meta.url),'utf8');
}
await build({
  entryPoints:['server.mjs'],outfile:'app.mjs',platform:'node',format:'esm',target:'node22',
  bundle:true,legalComments:'eof',define:{BUNDLED_UI:JSON.stringify(assets)},
});
