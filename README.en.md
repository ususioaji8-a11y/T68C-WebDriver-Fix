# T68-C Web Driver Fix (Unofficial)

**This is an independent, unofficial community fix. It is not affiliated with, approved, or supported by DIERYA, TMKB, or KEMOVE.**

This Chrome extension does not redistribute the vendor's driver code. It checks the SHA-256 of `app.js` fetched from `illumipc.com`; only on an exact supported hash does it make a one-expression change in memory and return the patched response to the official page. Unknown bundles or unexpected source fail closed and are left unchanged.

## Support

- Product: DIERYA × TMKB T68-C Web Driver
- Verified official bundle: `app.js`, SHA-256 `445ADD7A0B6B98990D30D4866AC4975364E8176C6B8E2FE50A08701648185080`
- Model definitions present in captured settings: `0416:7372` / `T68SEUSXYXNHJHERGB`, `2E3C:C365` / `T68SEUSHEARGB`
- The tested physical unit's VID/PID/product string and firmware version were not recorded. Compatibility with every unit or firmware is not guaranteed.
- Japanese guide: [README.md](README.md) and [INSTALL.md](INSTALL.md)
- Limitations: [LIMITATIONS.md](LIMITATIONS.md)

## Install

Download and extract the ZIP from GitHub Releases. Enable Chrome Developer mode and load the included `extension` folder using **Load unpacked**. See [INSTALL.en.md](INSTALL.en.md) for full steps and removal instructions.

This does not make the driver fully offline. The official UI and configuration assets remain in use. Before changing a key, confirm in the page console that `window.__T68C_UNOFFICIAL_FIX_STATUS__` is `applied`. Do not write if it is `waiting` or `blocked-*`.

## Safety and limitations

- The extension only handles the official site's `app.js`. It does not request WebHID access or send USB commands by itself. The official driver's normal device connection and write actions remain available; use only after confirming a complete keymap has loaded.
- Firmware updates, factory resets, and unknown commands are outside this fix.
- An official driver update changes the bundle hash and causes the extension to fail closed. Wait for a reviewed compatible release; do not disable the hash check.
- A user reported successful device operation. The retained verification record does not include the firmware, device identity, or detailed readback/reconnect results.
- Provided free for personal use, as-is. Review the official driver guidance, back up your keymap, and understand the limitations before use.

## License and trademarks

Original project materials (extension code, documentation, and tests) are under the MIT License ([LICENSE](LICENSE)). Rights to DIERYA/TMKB/KEMOVE names, marks, and the vendor driver remain with their respective owners. No vendor driver code is included; the extension locally modifies code fetched by the user's browser from the official site.

## Contributions

Bug reports should include the official `app.js` SHA-256, Chrome version, keyboard product name, firmware version if available, and extension console status. Do not post personal information or sensitive USB data.
