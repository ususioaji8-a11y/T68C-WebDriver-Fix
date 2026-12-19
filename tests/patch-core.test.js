const test = require('node:test');
const assert = require('node:assert/strict');
const { createHash } = require('node:crypto');
const fs = require('node:fs');
const path = require('node:path');
const { patch } = require('../extension/patch-core.js');

const key = 'witmod-app-0x5a';
function wmj1(source) {
  const payload = Buffer.from(source, 'utf8');
  const out = Buffer.alloc(payload.length + 4);
  out.write('WMJ1', 0, 'ascii');
  for (let i = 0; i < payload.length; i++) out[i + 4] = payload[i] ^ key.charCodeAt(i % key.length);
  return out;
}
const sha = bytes => createHash('sha256').update(bytes).digest('hex').toUpperCase();
const old = 'aJR[aK1*0x4+0x1]=aK2||aK4||aK5||aKa?aK3:0x0';
const fixed = 'aJR[aK1*0x4+0x1]=aK3';

test('patches exactly one anchor and preserves WMJ1 encoding', async () => {
  const input = wmj1(`function serializer(){${old}}`);
  const result = await patch(input, sha(input));
  assert.equal(result.status, 'patched');
  assert.equal(Buffer.from(result.bytes).subarray(0, 4).toString('ascii'), 'WMJ1');
  const plain = Buffer.from(result.bytes).subarray(4).map((b, i) => b ^ key.charCodeAt(i % key.length)).toString('utf8');
  assert.equal(plain, `function serializer(){${fixed}}`);
});

test('rejects a different bundle hash before decoding or changing it', async () => {
  const input = wmj1(old);
  const result = await patch(input, '0'.repeat(64));
  assert.equal(result.status, 'hash-mismatch');
  assert.equal(result.sha256, sha(input));
});

test('refuses a supported-hash fixture with a missing or duplicate patch anchor', async () => {
  for (const input of [wmj1('no anchor'), wmj1(`${old};${old}`)]) {
    await assert.rejects(patch(input, sha(input)), /Expected one serializer patch anchor/);
  }
});

test('release extension syntax and manifest are valid', () => {
  const root = path.resolve(__dirname, '..');
  const manifest = JSON.parse(fs.readFileSync(path.join(root, 'extension/manifest.json'), 'utf8'));
  assert.equal(manifest.manifest_version, 3);
  assert.ok(manifest.host_permissions.every(x => x.includes('illumipc.com')));
  assert.doesNotThrow(() => new Function(fs.readFileSync(path.join(root, 'extension/content.js'), 'utf8')));
  assert.doesNotThrow(() => new Function(fs.readFileSync(path.join(root, 'extension/patch-core.js'), 'utf8')));
});
