import {createHash} from 'node:crypto';
import {mkdtemp,rename,rm,writeFile} from 'node:fs/promises';
import {join} from 'node:path';

export const REPO='aephiaviktor/building-xp-settle';
const api='https://api.github.com/repos/'+REPO;
const headers={'User-Agent':'Building-XP-Settle',Accept:'application/vnd.github+json'};
const maxSize=12*1024*1024;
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
  const asset=release.assets?.find(item=>item.name==='app.mjs');
  const url='https://github.com/'+REPO+'/releases/download/'+release.tag_name+'/app.mjs';
  if (!asset || asset.browser_download_url!==url || !/^sha256:[0-9a-f]{64}$/.test(asset.digest) ||
      !Number.isSafeInteger(asset.size) || asset.size<=0 || asset.size>maxSize) {
    throw new Error('This release is missing a verifiable app.mjs update.');
  }
  return {version,available:true,url,digest:asset.digest,size:asset.size};
}
export async function install(root,current,expected,request=fetch) {
  const release=await latest(current,request);
  if (!release.available || release.version!==expected) throw new Error('The available release changed. Check again.');
  const response=await request(release.url,{headers:{'User-Agent':headers['User-Agent']},signal:AbortSignal.timeout(60000)});
  if (!response.ok || !response.body) throw new Error('Could not download the update from GitHub.');
  const chunks=[];
  let size=0;
  for await (const chunk of response.body) {
    size+=chunk.length;
    if (size>release.size) throw new Error('The download exceeds the release size.');
    chunks.push(chunk);
  }
  const data=Buffer.concat(chunks);
  if (size!==release.size || 'sha256:'+createHash('sha256').update(data).digest('hex')!==release.digest) throw new Error('The update did not match the GitHub release checksum.');
  const staging=await mkdtemp(join(root,'.xp-update-'));
  try {
    const staged=join(staging,'app.mjs');
    await writeFile(staged,data,{flush:true});
    await rename(staged,join(root,'app.mjs'));
  } finally { await rm(staging,{recursive:true,force:true}).catch(()=>{}); }
}
