import test from 'node:test';
import assert from 'node:assert/strict';
import { debounce } from './exercise.js';

test('trailing call uses latest arguments and receiver', t => {
  t.mock.timers.enable({apis:['setTimeout']});
  const calls=[];
  const wrapped=debounce(function (value) { calls.push([this.id,value]); },10);
  wrapped.call({id:1},'old');
  t.mock.timers.tick(5);
  wrapped.call({id:2},'new');
  t.mock.timers.tick(9);
  assert.deepEqual(calls,[]);
  t.mock.timers.tick(1);
  assert.deepEqual(calls,[[2,'new']]);
});
test('cancel clears pending work and allows reuse', t => {
  t.mock.timers.enable({apis:['setTimeout']});
  const calls=[];
  const wrapped=debounce(v=>calls.push(v),10);
  wrapped(1); wrapped.cancel(); t.mock.timers.tick(20);
  assert.deepEqual(calls,[]);
  wrapped(2); t.mock.timers.tick(10);
  assert.deepEqual(calls,[2]);
});
