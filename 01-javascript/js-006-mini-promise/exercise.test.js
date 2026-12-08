import test from 'node:test';
import assert from 'node:assert/strict';
import { MiniPromise } from './exercise.js';

test('executor is synchronous; settlement is one-time; handlers run later', async () => {
  const events=[];
  const p=new MiniPromise((resolve,reject)=>{events.push('executor'); resolve(2); reject(new Error('ignored'));});
  p.then(v=>events.push(v));
  events.push('after');
  assert.deepEqual(events,['executor','after']);
  await new Promise(resolve=>setImmediate(resolve));
  assert.deepEqual(events,['executor','after',2]);
});
test('chains values, exceptions and MiniPromise results',{timeout:1000},async()=>{
  const result=new MiniPromise(r=>r(2)).then(x=>x+1).then(x=>new MiniPromise(r=>r(x*2)));
  assert.equal(await result,6);
  const failure=new Error('bad');
  await assert.rejects(async()=>await new MiniPromise(r=>r(1)).then(()=>{throw failure;}),e=>e===failure);
  assert.equal(await new MiniPromise((_,reject)=>reject(failure)).then(undefined,()=>7),7);
  assert.equal(await new MiniPromise(r=>r(4)).then(),4);
});
