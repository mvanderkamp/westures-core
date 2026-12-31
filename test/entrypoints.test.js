/* global expect, test */
/* eslint-disable quotes */

'use strict';

const { execFileSync } = require('node:child_process');
const path = require('node:path');

const packageRoot = path.resolve(__dirname, '..');

function getExportNames(argumentsList) {
  return JSON.parse(execFileSync(process.execPath, argumentsList, {
    cwd: packageRoot,
  }));
}

test('exposes the same public API through CommonJS and ES Modules', () => {
  const commonjsExports = getExportNames([
    '-e',
    `console.log(JSON.stringify(Object.keys(require('westures-core')).sort()))`,
  ]);
  const esmExports = getExportNames([
    '--input-type=module',
    '-e',
    `import * as wes from 'westures-core';
    console.log(JSON.stringify(Object.keys(wes).sort()))`,
  ]);

  expect(commonjsExports).toEqual(esmExports);
  expect(commonjsExports).toContain('Region');
  expect(commonjsExports).toContain('PHASE');
});

test('preserves legacy CommonJS deep imports', () => {
  const output = execFileSync(process.execPath, [
    '-e',
    `for (const path of [
      'westures-core/index',
      'westures-core/index.js',
      'westures-core/dist/index',
      'westures-core/dist/index.js',
      'westures-core/src/Region',
      'westures-core/src/Region.js',
    ]) {
      require(path);
    }
    console.log('ok')`,
  ], {
    cwd: packageRoot,
  });

  expect(output.toString()).toBe('ok\n');
});
