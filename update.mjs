import {createHash} from 'node:crypto';
import {mkdtemp,open,rm} from 'node:fs/promises';
import {tmpdir} from 'node:os';
import {spawn} from 'node:child_process';
import {once} from 'node:events';
import {join} from 'node:path';

export const REPO='aephiaviktor/building-xp-settle';
const api='https://api.github.com/repos/'+REPO;
const headers={'User-Agent':'Building-XP-Settle',Accept:'application/vnd.github+json'};
const maxSize=300*1024*1024;
export const ASSET='Building-XP-Settle-Setup.exe';
function parts(version) {
  if (!/^(0|[1-9]\d*)\.(0|[1-9]\d*)\.(0|[1-9]\d*)$/.test(version)) throw new Error('Unexpected release version on GitHub.');
  return version.split('.').map(BigInt);
}
export function newer(candidate,current) {
  const a=parts(candidate), b=parts(current);
  const first=a.findIndex((part,index)=>part!==b[index]);
  return first!==-1 && a[first]>b[first];
}
export async function latest(current,request=fetch) {
  const res=await request(api+'/releases/latest',{headers,redirect:'error',signal:AbortSignal.timeout(15000)});
  if (res.status===404) throw new Error('No public GitHub release is available yet.');
  if (!res.ok) throw new Error('GitHub update check failed (HTTP '+res.status+').');
  const release=await res.json();
  if (release.draft || release.prerelease || typeof release.tag_name!=='string' || !release.tag_name.startsWith('v')) throw new Error('Expected a published stable release.');
  const version=release.tag_name.slice(1);
  if (!newer(version,current)) return {version,available:false};
  const asset=release.assets?.find(item=>item.name===ASSET);
  const url='https://github.com/'+REPO+'/releases/download/'+release.tag_name+'/'+ASSET;
  if (!asset || asset.browser_download_url!==url || !/^sha256:[0-9a-f]{64}$/.test(asset.digest) ||
      !Number.isSafeInteger(asset.size) || asset.size<=0 || asset.size>maxSize) {
    throw new Error('This release is missing a verifiable Windows installer.');
  }
  return {version,available:true,url,digest:asset.digest,size:asset.size};
}
export async function downloadInstaller(release,directory,request=fetch) {
  const folder=await mkdtemp(join(directory,'xp-setup-'));
  const file=join(folder,ASSET);
  try {
    const response=await request(release.url,{headers:{'User-Agent':headers['User-Agent']},signal:AbortSignal.timeout(300000)});
    if (!response.ok || !response.body) throw new Error('Could not download the Windows installer.');
    const hash=createHash('sha256');
    let size=0;
    const handle=await open(file,'wx',0o700);
    try {
      for await (const chunk of response.body) {
        size+=chunk.length;
        if (size>release.size) throw new Error('The download exceeds the release size.');
        hash.update(chunk);
        await handle.writeFile(chunk);
      }
      await handle.sync();
    } finally { await handle.close(); }
    if (size!==release.size || 'sha256:'+hash.digest('hex')!==release.digest) throw new Error('The installer did not match the GitHub checksum.');
    return file;
  } catch (error) { await rm(folder,{recursive:true,force:true}); throw error; }
}

export async function launch(file) {
  const child=spawn(file,[],{detached:true,stdio:'ignore',shell:false});
  await once(child,'spawn');
  child.unref();
}

export async function installAndLaunch(current,expected) {
  if (process.platform!=='win32') throw new Error('The published installer is for Windows.');
  const release=await latest(current);
  if (!release.available || (expected && release.version!==expected)) throw new Error('The available release changed. Check again.');
  await launch(await downloadInstaller(release,tmpdir()));
}
