import { parseLogs, parseTestResults, parseUtp } from '../src/parser';

describe('tryParseTestResults', () => {
  beforeEach(() => {
    jest.clearAllMocks();
  });

  it('should parse StandaloneLinux64-results.xml', async () => {
    const result = await parseTestResults('./tests/StandaloneLinux64-results.xml');
    console.log(JSON.stringify(result, null, 2));
    expect(result).toBeDefined();
    expect(result).toHaveProperty('id');
  });

  it('should handle a test case without output', async () => {
    const result = await parseTestResults('./tests/NoOutput-results.xml');
    const testCases = result['test-suite']['test-suite']['test-case'];
    expect(testCases[0]['output']).toBeUndefined();
    expect(parseLogs(testCases[0]['output'])).toEqual([]);
    expect(parseUtp(testCases[0]['output'])).toEqual([]);
    expect(parseLogs(testCases[1]['output'])).toEqual(['hello']);
  });
});