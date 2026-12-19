# T68-C Web Driver Fix (Unofficial)

**An unofficial community Chrome extension for a key assignment saving problem in the DIERYA × TMKB T68-C official Web Driver. This project is independent and is not approved, supported, or warranted by the manufacturer.**

## Get started

1. [Download v1.0.0](https://github.com/ususioaji8-a11y/T68C-WebDriver-Fix/releases/download/v1.0.0/T68C-WebDriver-Fix-v1.0.0.zip). The file is named **`T68C-WebDriver-Fix-v1.0.0.zip`**.
2. Extract the ZIP and load its `extension` folder into Chrome.
3. Reopen the official driver page, then change your key assignments.

See the [installation guide](INSTALL.en.md) for detailed steps. Japanese: [README.md](README.md) and [INSTALL.md](INSTALL.md).

## The symptom and the fix

This fix addresses key assignments that are not saved as entered in the T68-C official Web Driver. The Chrome extension checks the official driver code and corrects the saved-data transformation only when it finds the supported build. The official driver page and its normal keyboard connection workflow remain in use.

**Do not write settings to the keyboard until you have confirmed that the fix is active on the official driver page.** The extension does not patch a driver build it cannot verify.

## Compatibility

- Device: DIERYA × TMKB T68-C. Other models have not been tested.
- Site: official Web Driver at [illumipc.com](https://www.illumipc.com/).
- Verified driver bundle: `app.js`, SHA-256 `445ADD7A0B6B98990D30D4866AC4975364E8176C6B8E2FE50A08701648185080`.
- The official settings data contained model identifiers `0416:7372` / `T68SEUSXYXNHJHERGB` and `2E3C:C365` / `T68SEUSHEARGB`. The physical test unit's VID/PID and firmware version were not recorded.
- Successful operation on a physical T68-C was reported. Compatibility with every unit or firmware is not guaranteed.

## Safety and limitations

- The ZIP contains no vendor driver program. The extension checks the `app.js` fetched from the official site and modifies it in the browser only when the supported build matches.
- An official driver update changes its hash, so the fix will stop applying. Do not disable the check or force the patch onto another version.
- Chrome Developer mode and **Load unpacked** are required. This is not an automatic Chrome Web Store installation.
- The extension does not perform USB operations or request WebHID permission. Device connection and saving are still done through the official driver.
- Wait until the official driver has fully loaded the keymap and selected layer before making changes. Do not write after a read error or incomplete load. Check backup and recovery options first.
- Firmware updates, factory resets, and other USB commands are outside the scope of this fix. Other known constraints, including separately identified load-completion issues, are listed in [LIMITATIONS.md](LIMITATIONS.md).
- Retained hardware test records do not include the firmware, device identity, or detailed readback/reconnect results. See [LIMITATIONS.md](LIMITATIONS.md).

## If the fix does not apply

On the official driver page, open Chrome Developer Tools and enter this expression in Console:

```js
window.__T68C_UNOFFICIAL_FIX_STATUS__
```

- `applied`: the supported official driver was verified and patched.
- `waiting`: the official driver has not been processed yet. Reload the page and check again.
- `blocked-unknown-bundle` or `blocked-patch-error`: the driver build is unsupported or its format is unexpected. **Do not write settings.** Remove the extension and use the official driver unchanged.

## Uninstall

Open `chrome://extensions`, choose **Remove** for **Unofficial T68-C Web Driver Fix**, then reload the official driver page. Removing the extension does not clear a keymap already saved on the keyboard. Use the official driver to restore assignments if needed. A factory reset is not required.

## License and trademarks

Original project materials (extension code, documentation, and tests) are under the MIT License ([LICENSE](LICENSE)). Rights to the official driver and manufacturers' names and trademarks remain with their respective owners. This project is unofficial and provided without warranty.

For bug reports, include the extension status, Chrome version, official `app.js` SHA-256, and model/firmware if known. Use [GitHub Issues](https://github.com/ususioaji8-a11y/T68C-WebDriver-Fix/issues). Do not post personal information or sensitive USB data.
