import test from 'node:test';
import assert from 'node:assert/strict';
import { detectType } from './exercise.js';

test('classifies primitives and common built-ins', () => {
  const cases = [[undefined,'undefined'],[null,'null'],[false,'boolean'],[1,'number'],[NaN,'number'],[1n,'bigint'],['','string'],[Symbol(),'symbol'],[()=>{},'function'],[[],'array'],[new Date(0),'date'],[/x/g,'regexp'],[new Map(),'map'],[new Set(),'set'],[{},'object'],[Object.create(null),'object']];
  for (const [value,label] of cases) assert.equal(detectType(value),label);
});
