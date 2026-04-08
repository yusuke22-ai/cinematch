# App Store リリース チェックリスト

## STEP 1　準備（費用：$99）

- [ ] Apple Developer Program に登録
      → https://developer.apple.com/programs/enroll/
      → Apple IDでログイン → 個人 を選択 → クレカで $99 支払い
      → 承認まで最大48時間（たいてい即日）

- [ ] TMDB APIキーを取得（無料）
      → https://www.themoviedb.org/settings/api
      → `src/data/movies.ts` の `YOUR_TMDB_API_KEY` を書き換える

- [ ] `ios/CineMatch/Info.plist` の Bundle Identifier を変更
      → `com.yourname.cinematch` の `yourname` を自分の名前に変える
      → 例：`com.tanaka.cinematch`

---

## STEP 2　プライバシーポリシーを公開

- [ ] GitHub アカウントを作成（無料）
      → https://github.com

- [ ] 新しいリポジトリを作成
      → 名前：`cinematch`
      → Public に設定

- [ ] `appstore/privacy.html` をリポジトリにアップロード
      → ファイル名を `index.html` にして `docs/` フォルダに入れる

- [ ] GitHub Pages を有効化
      → リポジトリの Settings → Pages → Branch: main, /docs → Save
      → URL: `https://あなたのID.github.io/cinematch/`

- [ ] privacy.html の `support@cinematch.app` を自分のメールに変更

---

## STEP 3　Xcode でビルド

- [ ] パッケージインストール
      ```bash
      npm install
      cd ios && pod install && cd ..
      ```

- [ ] Xcode で `CineMatch.xcworkspace` を開く（.xcodeproj ではない）

- [ ] Signing & Capabilities を設定
      → Team: 自分のApple IDを選択
      → Bundle Identifier: `com.yourname.cinematch`

- [ ] 実機 or シミュレーターで動作確認

- [ ] Product → Archive でアーカイブビルドを作成
      → スキームが `CineMatch` になっていることを確認
      → Any iOS Device（arm64）を選択

---

## STEP 4　App Store Connect に提出

- [ ] App Store Connect にログイン
      → https://appstoreconnect.apple.com

- [ ] 新しいアプリを作成
      → + ボタン → 新規アプリ
      → プラットフォーム: iOS
      → 名前: CineMatch
      → 言語: 日本語
      → バンドルID: com.yourname.cinematch
      → SKU: cinematch-v1（任意の文字列）

- [ ] メタデータを入力（`appstore/metadata.md` を参照）
      - [ ] 説明文（日本語）
      - [ ] キーワード
      - [ ] サポートURL
      - [ ] プライバシーポリシーURL

- [ ] スクリーンショットをアップロード（最低3枚）
      → `appstore/assets-guide.md` を参照

- [ ] アプリのプライバシー設定
      → 「データを収集しない」を選択
      → 理由：ユーザーデータをサーバーに送信しないため

- [ ] Xcode の Organizer からアップロード
      → Distribute App → App Store Connect → Upload

- [ ] ビルドを選択して「審査に提出」

---

## STEP 5　審査対応（1〜3日）

Apple の審査で確認されること：
- アプリが説明通りに動作するか
- クラッシュしないか
- プライバシーポリシーが存在するか
- TMDB帰属表示があるか（Info.plist に記載済み）

よくあるリジェクト理由と対策：

| リジェクト理由 | 対策 |
|---|---|
| プライバシーポリシーが見つからない | GitHub PagesのURLが正しいか確認 |
| アプリがクラッシュする | 実機でテストしてから提出 |
| スクリーンショットが実際と異なる | 実際の画面を撮影する |
| 外部リンクの説明不足 | 審査メモに「YouTubeで予告編を開く」と記載 |

---

## リリース後にやること

- [ ] TestFlight でベータテスト（友達に試してもらう）
      → App Store Connect → TestFlight → 内部テスター追加

- [ ] SNSで告知（X, Instagram, TikTok）

- [ ] ユーザーレビューを確認してアップデート

---

## かかる時間の目安

| ステップ | 目安時間 |
|---|---|
| STEP 1（準備） | 1〜2時間 |
| STEP 2（プライバシーポリシー公開） | 30分 |
| STEP 3（Xcodeビルド） | 2〜4時間（初回） |
| STEP 4（App Store Connect 入力） | 1〜2時間 |
| STEP 5（審査待ち） | 1〜3日 |

**合計：最短3日でリリース可能**
