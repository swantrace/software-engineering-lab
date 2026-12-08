import test from 'node:test';
import assert from 'node:assert/strict';
import { throttle } from './exercise.js';

test('executes immediately, ignores intervening calls, allows next window', t => {
  t.mock.timers.enable({apis:['setTimeout','Date'],now:0});
  const calls=[];
  const wrapped=throttle(function (v){calls.push([this.id,v]);},10);
  wrapped.call({id:1},'first'); t.mock.timers.tick(5);
  wrapped.call({id:2},'ignored'); t.mock.timers.tick(5);
  wrapped.call({id:3},'next'); wrapped.call({id:4},'ignored');
  t.mock.timers.tick(20);
  assert.deepEqual(calls,[[1,'first'],[3,'next']]);
});
