# Known limitations / 既知の制約

- The supported build is pinned to the captured official `app.js` SHA-256 in `extension/content.js`. A changed hash is intentionally not patched.
- The captured configuration contains the listed T68-C models, but the exact USB identity and firmware of the user-tested unit are absent from retained records.
- The user reported successful T68-C operation. The recorded mock suite was 32/32 passing and a generated bundle was syntax-checked; no detailed hardware protocol capture or full device test matrix is included in this public package.
- Automated browser launch in the authoring environment was blocked by local-browser networking, so an independent browser UI test was not captured.
- Page 9 completion, idle-timeout partial reads, and shared default/Fn completion state were found separately. This release does not modify those read/scheduler paths. Do not write from an incomplete or stale keymap read.
- Chrome unpacked extensions are intended for local development/testing and may require Developer mode. This package is not in the Chrome Web Store.
- This project is unofficial and provided without warranty. It cannot guarantee compatibility with changed driver assets, firmware, or all keyboard variants.
