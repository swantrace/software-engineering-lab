import test from 'node:test';
import assert from 'node:assert/strict';
import { retry } from './exercise.js';

test('retries sync/async failures with exponential backoff',async()=>{
  const attempts=[],delays=[];
  const result=await retry(n=>{attempts.push(n); if(n===1)throw Error('sync'); if(n===2)return Promise.reject(Error('async')); return 'ok';},{maxAttempts:3,baseDelay:10,sleep:async ms=>{delays.push(ms);}});
  assert.equal(result,'ok'); assert.deepEqual(attempts,[1,2,3]); assert.deepEqual(delays,[10,20]);
});
test('stops after last failure and never sleeps afterwards',async()=>{
  const last=Error('last'); let count=0; const delays=[];
  await assert.rejects(retry(()=>{count++; throw last;},{maxAttempts:2,baseDelay:5,sleep:async ms=>{delays.push(ms);}}),e=>e===last);
  assert.equal(count,2); assert.deepEqual(delays,[5]);
  await assert.rejects(retry(()=>{throw Error('must not run');},{maxAttempts:0}),RangeError);
});
