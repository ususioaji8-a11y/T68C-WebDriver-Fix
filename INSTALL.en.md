# Install and uninstall

This extension uses the official Web Driver page and applies a fix only when it confirms a supported build. Do not save settings to the keyboard until you have completed these steps.

## Install

1. Open the [v1.0.0 GitHub Release](https://github.com/ususioaji8-a11y/T68C-WebDriver-Fix/releases/tag/v1.0.0) and download `T68C-WebDriver-Fix-v1.0.0.zip`.
2. Right-click the downloaded ZIP and choose **Extract All**.
3. In Google Chrome, open `chrome://extensions`.
4. Turn on **Developer mode** in the upper-right corner.
5. Choose **Load unpacked** and select the **`extension` folder** inside the extracted folder (do not select the ZIP itself).
6. Open the [official Web Driver](https://www.illumipc.com/) in a new tab, or reload its existing tab.
7. Check the fix status before saving any settings for the first time.

## Check the status

On the official driver page, open Chrome Developer Tools (usually by pressing `F12`). Select the **Console** tab, enter this expression, and press Enter:

```js
window.__T68C_UNOFFICIAL_FIX_STATUS__
```

- `applied` means the fix was applied to the supported build. Confirm that the complete keymap has loaded and that the intended layer is selected before making changes.
- `waiting` means processing has not completed. Check again after the official driver loads.
- `blocked-unknown-bundle` or `blocked-patch-error` means the driver build is unsupported or its format is unexpected. **Do not write settings.** Remove the extension or use the official driver without the fix.

Do not bypass the version check or modify the extension code.

## Uninstall

1. Open `chrome://extensions`.
2. Choose **Remove** for **Unofficial T68-C Web Driver Fix**.
3. Close and reopen, or reload, the official driver tab.

Removing the extension does not clear assignments already saved to the keyboard. Use the official driver to restore them if needed. A factory reset is not required.

## Safe use

- Check your keymap backup and recovery options first.
- Do not save settings if a read error occurs or you cannot confirm the complete key list and target layer.
- The extension does not grant WebHID access or perform USB operations. The official driver's normal workflow is still required.
- Supported official bundle SHA-256: `445ADD7A0B6B98990D30D4866AC4975364E8176C6B8E2FE50A08701648185080`. An official driver update may stop the fix from applying. See [known limitations](LIMITATIONS.md).

日本語: [INSTALL.md](INSTALL.md)。
