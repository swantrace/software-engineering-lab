import test from 'node:test';
import assert from 'node:assert/strict';
import { asyncPipeline } from './exercise.js';

test('runs left-to-right and waits for each dependency',async()=>{
  const events=[]; const run=asyncPipeline(x=>{events.push('first');return x+1;},async x=>{await Promise.resolve();events.push('second');return x*2;},x=>{events.push('third');return x-1;});
  assert.equal(await run(3),7); assert.deepEqual(events,['first','second','third']);
  assert.equal(await asyncPipeline()(5),5);
});
test('stops on sync throw or rejection',async()=>{
  const error=Error('bad');
  for(const fail of [()=>{throw error;},async()=>{throw error;}]){
    const run=asyncPipeline(x=>x,fail,()=>assert.fail('later step ran'));
    await assert.rejects(run(1),e=>e===error);
  }
});
