import test from 'node:test';
import assert from 'node:assert/strict';
import { withTimeout } from './exercise.js';

test('returns result and clears timer before deadline',async t=>{
  t.mock.timers.enable({apis:['setTimeout']});
  let signal;
  assert.equal(await withTimeout(s=>{signal=s; return 42;},10),42);
  t.mock.timers.tick(20);
  assert.equal(signal.aborted,false);
});
test('rejects at deadline and requests cooperative cancellation',async t=>{
  t.mock.timers.enable({apis:['setTimeout']});
  let signal;
  const p=withTimeout(s=>{signal=s; return new Promise((_,reject)=>s.addEventListener('abort',()=>reject(Error('aborted')),{once:true}));},10);
  const rejection=assert.rejects(p,{name:'TimeoutError'});
  await Promise.resolve();
  t.mock.timers.tick(10);
  await rejection; assert.equal(signal.aborted,true);
});
test('propagates synchronous task errors',async()=>{
  const error=Error('sync'); await assert.rejects(withTimeout(()=>{throw error;},20),e=>e===error);
});
