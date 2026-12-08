import test from 'node:test';
import assert from 'node:assert/strict';
import { compose } from './exercise.js';

test('right-to-left composition and identity',()=>{
  assert.equal(compose(x=>x+1,x=>x*2)(3),7);
  const value={}; assert.equal(compose()(value),value);
  assert.equal(compose(x=>String(x))(7),'7');
});
test('propagates errors',()=>{
  const err=Error('bad'); assert.throws(()=>compose(()=>{throw err;},x=>x)(1),e=>e===err);
});
