import test from 'node:test';
import assert from 'node:assert/strict';
import { promiseAll } from './exercise.js';

test('resolves values, thenables and empty iterable in input order', async () => {
  let release;
  const slow=new Promise(r=>{release=r;});
  const result=promiseAll(new Set([slow,2,{then:r=>r(3)}]));
  release(1);
  assert.deepEqual(await result,[1,2,3]);
  assert.deepEqual(await promiseAll([]),[]);
});
test('rejects on failed input and throwing iterator',async()=>{
  const error=new Error('failure');
  const rejected=Promise.reject(error);
  rejected.catch(()=>{}); // Prevent an unhandled rejection in the unfinished starter.
  await assert.rejects(promiseAll([Promise.resolve(1),rejected]),e=>e===error);
  function* broken(){yield 1; throw error;}
  await assert.rejects(promiseAll(broken()),e=>e===error);
});
