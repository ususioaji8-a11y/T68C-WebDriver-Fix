(() => {
  'use strict';
  const MAGIC = [0x57, 0x4d, 0x4a, 0x31];
  const XOR_KEY = 'witmod-app-0x5a';
  const OLD = 'aJR[aK1*0x4+0x1]=aK2||aK4||aK5||aKa?aK3:0x0';
  const FIXED = 'aJR[aK1*0x4+0x1]=aK3';

  async function patch(input, expectedSha256) {
    const bytes = input instanceof Uint8Array ? input : new Uint8Array(input);
    const digest = await crypto.subtle.digest('SHA-256', bytes);
    const sha256 = Array.from(new Uint8Array(digest), b => b.toString(16).padStart(2, '0')).join('').toUpperCase();
    if (sha256 !== expectedSha256.toUpperCase()) return { status: 'hash-mismatch', sha256 };
    if (bytes.length < 4 || MAGIC.some((b, i) => bytes[i] !== b)) throw new Error('WMJ1 header mismatch');

    const payload = bytes.slice(4);
    for (let i = 0; i < payload.length; i++) payload[i] ^= XOR_KEY.charCodeAt(i % XOR_KEY.length);
    const decoded = new TextDecoder('utf-8', { fatal: true }).decode(payload);
    const hits = decoded.split(OLD).length - 1;
    if (hits !== 1) throw new Error(`Expected one serializer patch anchor; found ${hits}`);
    const patched = decoded.replace(OLD, FIXED);
    if (patched.includes(OLD) || !patched.includes(FIXED)) throw new Error('Patch postcondition failed');

    const patchedPayload = new TextEncoder().encode(patched);
    const output = new Uint8Array(patchedPayload.length + 4);
    output.set(MAGIC, 0);
    for (let i = 0; i < patchedPayload.length; i++) output[i + 4] = patchedPayload[i] ^ XOR_KEY.charCodeAt(i % XOR_KEY.length);
    return { status: 'patched', sha256, bytes: output };
  }

  const api = Object.freeze({ patch });
  if (typeof module === 'object' && module.exports) module.exports = api;
  if (typeof window === 'object') Object.defineProperty(window, 'T68CFix', { value: api, configurable: false });
})();
