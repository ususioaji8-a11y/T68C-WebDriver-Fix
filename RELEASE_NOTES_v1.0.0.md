# v1.0.0 — T68-C Web Driver keymap serialization fix

Unofficial Chrome unpacked extension for one captured official T68-C driver build. It verifies the official `app.js` SHA-256 before applying the minimal serializer fix in memory. Unknown builds are left unchanged.

## Download

Attach `T68C-WebDriver-Fix-v1.0.0.zip` to the GitHub Release. Extract it and follow `INSTALL.md` or `INSTALL.en.md`.

## Supported source bundle

`app.js` SHA-256: `445ADD7A0B6B98990D30D4866AC4975364E8176C6B8E2FE50A08701648185080`

## Verification

- The extension's transform of the captured official bundle produces SHA-256 `1A8656E836DB755CD927488D0A5124B5153B7AEC3F76CF553E9A3D47295CAC80`, byte-identical to the isolated minimal fixed bundle.
- Release patcher tests: 4/4 passing.
- Existing official-function mock suite: 32/32 passing (upstream retained test record).
- User reported successful T68-C hardware operation; exact firmware and per-step readback details were not retained.

This release does not include vendor driver source. The patch is unofficial and provided without warranty. See `LIMITATIONS.md`.
