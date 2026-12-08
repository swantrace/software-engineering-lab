import test from 'node:test';
import assert from 'node:assert/strict';
import { groupBy } from './exercise.js';

test('preserves order and handles object keys',()=>{
  const a={},b={}; const items=[{key:a,v:1},{key:b,v:2},{key:a,v:3}];
  const result=groupBy(items,x=>x.key);
  assert.ok(result instanceof Map);
  assert.deepEqual([...result.keys()],[a,b]);
  assert.deepEqual(result.get(a),[items[0],items[2]]);
  assert.deepEqual(groupBy([],x=>x),new Map());
});
