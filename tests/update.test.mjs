import assert from 'node:assert/strict';
import {test} from 'node:test';
import {mkdtemp,writeFile,readFile,rm} from 'node:fs/promises';
import {tmpdir} from 'node:os';
import {join} from 'node:path';
import {createHash} from 'node:crypto';
import {newer,install,REPO} from '../update.mjs';

test('release order is numeric and excludes prereleases',()=>{
  assert.equal(newer('0.10.0','0.2.1'),true);
  assert.equal(newer('0.2.0','0.2.1'),false);
  assert.equal(newer('0.2.1','0.2.1'),false);
  assert.throws(()=>newer('0.3.0-rc1','0.2.1'));
});

test('update replaces only the bundled app after verifying the selected release',async()=>{
  const dir=await mkdtemp(join(tmpdir(),'xp-test-'));
  const tag='v0.2.2', data='release test';
  const url='https://github.com/'+REPO+'/releases/download/'+tag+'/app.mjs';
  const digest='sha256:'+createHash('sha256').update(data).digest('hex');
  const release={tag_name:tag,assets:[{name:'app.mjs',browser_download_url:url,digest,size:data.length}]};
  let content=data;
  const request=async path=>path===url?new Response(content):Response.json(release);
  try {
    await writeFile(join(dir,'app.mjs'),'original');
    await writeFile(join(dir,'settings.json'),'user settings');
    content='changed test';
    await assert.rejects(install(dir,'0.2.1','0.2.2',request),/checksum/);
    assert.equal(await readFile(join(dir,'app.mjs'),'utf8'),'original');
    content=data;
    await assert.rejects(install(dir,'0.2.1','0.2.3',request),/changed/);
    await install(dir,'0.2.1','0.2.2',request);
    assert.equal(await readFile(join(dir,'app.mjs'),'utf8'),data);
    assert.equal(await readFile(join(dir,'settings.json'),'utf8'),'user settings');
  } finally {await rm(dir,{recursive:true,force:true});}
});
