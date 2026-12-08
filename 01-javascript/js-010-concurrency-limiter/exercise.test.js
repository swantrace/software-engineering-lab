import test from 'node:test';
import assert from 'node:assert/strict';
import { mapWithConcurrency } from './exercise.js';

const flush=()=>new Promise(resolve=>setImmediate(resolve));
function deferred(){let resolve,reject;const promise=new Promise((a,b)=>{resolve=a;reject=b;});return {promise,resolve,reject};}
test('limits active work and preserves input order',{timeout:2000},async()=>{
  const gates=Array.from({length:4},deferred); const starts=[]; let active=0,peak=0;
  const pending=mapWithConcurrency([10,20,30,40],2,async(v,i)=>{starts.push(i);active++;peak=Math.max(peak,active);try{await gates[i].promise;return v+i;}finally{active--;}});
  // Attach a rejection observer before the first event-loop turn.
  pending.catch(()=>{});
  try {
    await flush(); assert.deepEqual(starts,[0,1]);
    gates[1].resolve(); await flush(); assert.deepEqual(starts,[0,1,2]);
    gates[2].resolve(); await flush(); assert.deepEqual(starts,[0,1,2,3]);
    gates[3].resolve(); gates[0].resolve();
    assert.deepEqual(await pending,[10,21,32,43]); assert.equal(peak,2);
  } finally { for(const gate of gates)gate.resolve(); await pending.catch(()=>{}); }
});
test('empty input and invalid limit',async()=>{
  assert.deepEqual(await mapWithConcurrency([],2,()=>assert.fail('mapper called')),[]);
  await assert.rejects(mapWithConcurrency([1],0,()=>assert.fail('mapper called')),RangeError);
});
test('rejects, stops launching work, observes in-flight rejection',{timeout:2000},async()=>{
  const gates=[deferred(),deferred()]; const started=[]; const failure=Error('first');
  const p=mapWithConcurrency([0,1,2],2,(_,i)=>{started.push(i);return gates[i]?.promise;});
  const observed=assert.rejects(p,e=>e===failure);
  observed.catch(()=>{});
  try {
    await flush(); assert.deepEqual(started,[0,1]); gates[0].reject(failure); await flush();
    assert.deepEqual(started,[0,1]); await observed;
    gates[1].reject(Error('late')); await flush(); assert.deepEqual(started,[0,1]);
  } finally { for(const gate of gates)gate.resolve(); await p.catch(()=>{}); await observed.catch(()=>{}); }
});
test('handles synchronous throws',async()=>{
  const err=Error('sync'); await assert.rejects(mapWithConcurrency([1],1,()=>{throw err;}),e=>e===err);
});
