import assert from 'node:assert/strict';
import {mkdtemp,rm,writeFile} from 'node:fs/promises';
import {tmpdir} from 'node:os';
import {join} from 'node:path';
import {test} from 'node:test';
import {setTimeout as delay} from 'node:timers/promises';
import {openSettlement} from '../service.mjs';

test('receipt polling and resuming Auto Settle respect the configured batch interval',async t=>{
  t.mock.timers.enable({apis:['Date','setInterval'],now:100000});
  const folder=await mkdtemp(join(tmpdir(),'xp-cadence-'));
  t.after(()=>rm(folder,{recursive:true,force:true}));
  const profile='11111111111111111111111111111111';
  await writeFile(join(folder,'settings.json'),JSON.stringify({profile,interval:30}));
  let sends=0;
  let polls=0;
  const chain={
    check:async()=>({dto:{profile,signerReady:true,rows:[]},context:{signingKey:true}}),
    previewBatch:async()=>({stakes:[{id:'stake',location:'Pranum'}]}),
    signBatch:async()=>({signature:'batch-'+(sends+1),expiry:123n}),
    submit:async()=>{sends++},
    receipt:async()=>++polls===1?null:{kind:'confirmed',credit:16n,credits:[16n]},
  };
  const service=await openSettlement(folder,'test',null,()=>chain);
  async function waitForIdle() {
    for (let i=0;i<1000 && service.state().busy;i++) await delay(2);
    assert.equal(service.state().busy,false);
  }
  async function tick(ms) {
    t.mock.timers.tick(ms);
    await waitForIdle();
  }
  await waitForIdle();
  await service.act('/api/mode',{mode:'auto'});
  await tick(1000);
  assert.equal(sends,1);
  await tick(1000);
  assert.ok(service.state().pending);
  await tick(5000);
  const receiptAt=service.state().history[0].at;
  assert.equal(receiptAt,Date.now());
  assert.equal(service.state().pending,null);
  assert.equal(service.state().nextCheck,receiptAt+30000);
  await service.act('/api/mode',{mode:'paused'});
  await service.act('/api/mode',{mode:'auto'});
  await tick(29000);
  assert.equal(sends,1);
  await tick(1000);
  assert.equal(sends,2);
});
