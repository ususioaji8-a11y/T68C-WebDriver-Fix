(() => {
  'use strict';

  // Exact captured official app.js container. Unknown updates fail closed.
  const OFFICIAL_SHA256 = '445ADD7A0B6B98990D30D4866AC4975364E8176C6B8E2FE50A08701648185080';
  const originalFetch = window.fetch.bind(window);
  let status = 'waiting';

  const log = (message, details = {}) => {
    console.info('[T68-C unofficial fix]', message, details);
  };

  window.fetch = async function(input, init) {
    const response = await originalFetch(input, init);
    let url;
    try { url = new URL(typeof input === 'string' ? input : input.url, location.href); }
    catch { return response; }
    if (url.origin !== location.origin || !/(^|\/)app\.js$/.test(url.pathname) || !response.ok) return response;

    try {
      const bytes = new Uint8Array(await response.clone().arrayBuffer());
      const result = await window.T68CFix.patch(bytes, OFFICIAL_SHA256);
      if (result.status === 'hash-mismatch') {
        status = 'blocked-unknown-bundle';
        log('Official app.js hash does not match the supported build; left unchanged.', { sha256: result.sha256 });
        return response;
      }
      const headers = new Headers(response.headers);
      headers.delete('content-length');
      headers.delete('content-encoding');
      status = 'applied';
      log('Pinned official bundle verified and minimal keymap fix applied.', { sourceSha256: result.sha256 });
      return new Response(result.bytes, { status: response.status, statusText: response.statusText, headers });
    } catch (error) {
      status = 'blocked-patch-error';
      log('Could not safely patch app.js; original response returned unchanged.', { error: String(error) });
      return response;
    }
  };

  Object.defineProperty(window, '__T68C_UNOFFICIAL_FIX_STATUS__', {
    configurable: false,
    enumerable: false,
    get: () => status
  });
  log('Installed; waiting for the pinned official app.js request.');
})();
