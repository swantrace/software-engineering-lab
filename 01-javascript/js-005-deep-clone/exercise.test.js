import test from 'node:test';
import assert from 'node:assert/strict';
import { deepClone } from './exercise.js';

test('clones nested data, sparse arrays and null prototypes', () => {
  const input={arr:[{x:1},,3],dict:Object.assign(Object.create(null),{x:2})};
  const copy=deepClone(input);
  assert.notEqual(copy,input); assert.notEqual(copy.arr,input.arr);
  assert.notEqual(copy.arr[0],input.arr[0]);
  assert.equal(1 in copy.arr,false); assert.equal(copy.arr.length,3);
  assert.equal(Object.getPrototypeOf(copy.dict),null);
  assert.deepEqual(copy,input);
  copy.arr[0].x=7; assert.equal(input.arr[0].x,1);
});
test('preserves cycles, aliases and supported built-ins', () => {
  const key={id:1}; const re=/a/g; re.lastIndex=2;
  const input={key,date:new Date(123),re,map:new Map([[key,key]]),set:new Set([key])}; input.self=input;
  const copy=deepClone(input);
  assert.equal(copy.self,copy); assert.notEqual(copy.key,key);
  assert.notEqual(copy.map,input.map); assert.equal(copy.map.get(copy.key),copy.key);
  assert.notEqual(copy.set,input.set); assert.equal(copy.set.has(copy.key),true);
  assert.notEqual(copy.date,input.date); assert.equal(copy.date.getTime(),123);
  assert.notEqual(copy.re,re); assert.equal(copy.re.source,'a'); assert.equal(copy.re.flags,'g'); assert.equal(copy.re.lastIndex,2);
});
test('rejects unsupported class instances', () => {
  class Custom {}
  assert.throws(()=>deepClone(new Custom()),TypeError);
});
