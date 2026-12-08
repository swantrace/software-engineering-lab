import test from 'node:test';
import assert from 'node:assert/strict';
import { spawnSync } from 'node:child_process';
import { fileURLToPath } from 'node:url';
import { predictOrder } from './exercise.js';

test('prediction matches actual Node runtime output',()=>{
  const run=spawnSync(process.execPath,[fileURLToPath(new URL('./scenario.js',import.meta.url))],{encoding:'utf8',timeout:2000});
  assert.equal(run.status,0,run.stderr);
  assert.deepEqual(predictOrder(),run.stdout.trim().split(/\r?\n/));
});
