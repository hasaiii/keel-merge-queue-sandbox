import assert from 'node:assert/strict'
import test from 'node:test'
import { value } from '../src/value.mjs'

test('value equals 1', () => {
  assert.equal(value, 1)
})
