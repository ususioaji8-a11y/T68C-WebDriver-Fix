# T68-C Web Driver Fix v1.0.0

## 日本語

DIERYA × TMKB T68-C公式Webドライバーで、キー割り当てが正しく保存されない症状に対する非公式修正版です。対応する公式ドライバー版を確認できた場合だけ、ブラウザー内で保存データの変換を修正します。公式ソースコードは含みません。

### ダウンロードと導入

GitHub Releasesから **`T68C-WebDriver-Fix-v1.0.0.zip`** をダウンロードし、展開後に含まれる`extension`フォルダーをChromeで読み込んでください。詳しくは[README](README.md)と[インストール手順](INSTALL.md)を参照してください。

### 対応版・検証

- 対応する公式`app.js` SHA-256: `445ADD7A0B6B98990D30D4866AC4975364E8176C6B8E2FE50A08701648185080`
- 修正パッチのテスト: 4/4成功。変換後bundleは既知の最小修正版とバイト単位で一致。
- T68-C実機での正常動作報告あり。実機のファームウェアと読み戻し・再接続の詳細記録はありません。
- 公式ドライバー更新後は対応外となる可能性があります。制約と安全上の注意は[LIMITATIONS.md](LIMITATIONS.md)とREADMEを確認してください。

## English

An unofficial fix for key assignments that are not saved correctly by the DIERYA × TMKB T68-C official Web Driver. It modifies the saved-data transformation in the browser only after verifying the supported official driver build. No vendor source code is included.

### Download and install

Download **`T68C-WebDriver-Fix-v1.0.0.zip`** from GitHub Releases, extract it, and load the included `extension` folder in Chrome. See the [README](README.en.md) and [installation guide](INSTALL.en.md).

### Supported build and verification

- Supported official `app.js` SHA-256: `445ADD7A0B6B98990D30D4866AC4975364E8176C6B8E2FE50A08701648185080`
- Patch tests: 4/4 passed. The transformed bundle matches the known minimal fixed bundle byte for byte.
- Successful operation on a physical T68-C was reported. The firmware and detailed readback/reconnect records are unavailable.
- An official driver update may be unsupported. Review [LIMITATIONS.md](LIMITATIONS.md) and the README for constraints and safety information.
