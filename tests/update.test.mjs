import assert from 'node:assert/strict';
import {test} from 'node:test';
import {mkdtemp,readFile,rm} from 'node:fs/promises';
import {tmpdir} from 'node:os';
import {join} from 'node:path';
import {createHash} from 'node:crypto';
import {newer,latest,downloadInstaller,ASSET,REPO} from '../update.mjs';

test('release order is numeric and excludes prereleases',()=>{
  assert.equal(newer('0.10.0','0.2.1'),true);
  assert.equal(newer('0.2.0','0.2.1'),false);
  assert.equal(newer('0.2.1','0.2.1'),false);
  assert.throws(()=>newer('0.3.0-rc1','0.2.1'));
});

test('installer download verifies the GitHub release digest',async()=>{
  const dir=await mkdtemp(join(tmpdir(),'xp-test-'));
  const tag='v0.2.2', data='release test';
  const url='https://github.com/'+REPO+'/releases/download/'+tag+'/'+ASSET;
  const digest='sha256:'+createHash('sha256').update(data).digest('hex');
  const release={tag_name:tag,assets:[{name:ASSET,browser_download_url:url,digest,size:data.length}]};
  let content=data;
  const request=async path=>path===url?new Response(content):Response.json(release);
  try {
    const selected=await latest('0.2.1',request);
    assert.equal(selected.version,'0.2.2');
    content='changed test';
    await assert.rejects(downloadInstaller(selected,dir,request),/checksum/);
    content=data;
    const file=await downloadInstaller(selected,dir,request);
    assert.equal(await readFile(file,'utf8'),data);
  } finally {await rm(dir,{recursive:true,force:true});}
});
