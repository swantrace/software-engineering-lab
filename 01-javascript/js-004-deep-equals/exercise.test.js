import test from 'node:test';
import assert from 'node:assert/strict';
import { deepEquals } from './exercise.js';

test('primitives, nested values, keys and array holes', () => {
  assert.equal(deepEquals(NaN,NaN),true);
  assert.equal(deepEquals(0,-0),false);
  assert.equal(deepEquals({a:[1,2],b:true},{b:true,a:[1,2]}),true);
  assert.equal(deepEquals({a:undefined},{}),false);
  assert.equal(deepEquals([1,2],[2,1]),false);
  assert.equal(deepEquals(Array(1),[undefined]),false);
  assert.equal(deepEquals(new Date(0),new Date(0)),false);
});
test('cycles and shared-reference topology', () => {
  const a={value:1},b={value:1}; a.self=a; b.self=b;
  assert.equal(deepEquals(a,b),true);
  b.value=2; assert.equal(deepEquals(a,b),false);
  const shared={x:1};
  assert.equal(deepEquals({a:shared,b:shared},{a:{x:1},b:{x:1}}),false);
  assert.equal(deepEquals({a:{x:1},b:{x:1}},{a:shared,b:shared}),false);
});
