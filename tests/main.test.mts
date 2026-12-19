import { test } from 'node:test';
import * as assert from 'node:assert/strict';
import { parseLogs, parseTestResults, parseUtp } from '../src/parser.ts';

test('parses StandaloneLinux64-results.xml', async () => {
  const result = await parseTestResults('./tests/StandaloneLinux64-results.xml');
  assert.ok(result);
  assert.ok('id' in result);
});

test('handles a test case without output', async () => {
  const result = await parseTestResults('./tests/NoOutput-results.xml');
  const testCases = result['test-suite']['test-suite']['test-case'];
  assert.equal(testCases[0]['output'], undefined);
  assert.deepEqual(parseLogs(testCases[0]['output']), []);
  assert.deepEqual(parseUtp(testCases[0]['output']), []);
  assert.deepEqual(parseLogs(testCases[1]['output']), ['hello']);
});
