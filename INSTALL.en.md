# Install and uninstall

## Install

1. Download the latest ZIP from GitHub Releases and extract it to a folder of your choice.
2. In Google Chrome, open `chrome://extensions`.
3. Enable **Developer mode**.
4. Click **Load unpacked** and select the extracted `extension` folder.
5. Open or reload `https://www.illumipc.com/`.
6. In the driver's developer console, check `window.__T68C_UNOFFICIAL_FIX_STATUS__`. Proceed with a key change only when it reports `applied`.

`waiting` means the app bundle has not been processed yet. `blocked-unknown-bundle` means the official bundle is not the supported build; `blocked-patch-error` means its format was unexpected. In either case, do not write settings. Use the unmodified official driver or remove the extension. Never bypass the hash check.

## Uninstall

1. Open `chrome://extensions`.
2. Click **Remove** on **Unofficial T68-C Web Driver Fix**.
3. Close and reopen, or reload, the official driver tab.

Removing the extension stops patching future page loads. A keymap already saved to the keyboard remains there; use the official driver to restore the original assignment if needed. A factory reset is not required.

## Safe use

- Confirm backup and recovery options first.
- Wait for the keymap and target layer to finish loading before making changes.
- Do not write after a read error or incomplete load.
- This extension does not grant WebHID access automatically. The official driver's normal connection and write flow is still required.
