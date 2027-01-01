import {test} from 'node:test';
import assert from 'node:assert/strict';
import {analyze} from '../site/model.js';
test('recognizes repeated titles and ignores fenced examples',()=>{
 const result=analyze(['# Setup\n# Setup\n[ok](#setup-1)\n~~~md\n[ignore](#bad)\n~~~\n[broken](#lost)']);
 assert.match(result,/Checked 2 same-page links; 1 missing/);
 assert.match(result,/Line 7: #lost/);
 assert.doesNotMatch(result,/#bad/);
});

test('escapes decoded formatting and flattens control characters in the export',()=>{
 const result=analyze(['[bad](#word%0A%3Cimg%3E)']);
 assert.match(result,/Line 1: #word \\<img\\>/);
});

test('reports zero links and zero missing anchors for an empty README', () => {
  assert.match(analyze(['']), /^Checked 0 same-page links; 0 missing\.$/m);
});
