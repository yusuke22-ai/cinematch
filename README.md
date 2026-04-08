# CineMatch

映画・ドラマ・アニメのマッチングSNSアプリ

## セットアップ

### 1. 依存関係インストール
```bash
npm install
# iOS
cd ios && pod install && cd ..
```

### 2. TMDB APIキー取得（無料）
1. https://www.themoviedb.org/settings/api にアクセス
2. 無料アカウント登録 → APIキー取得
3. `src/services/tmdb.ts` の `YOUR_TMDB_API_KEY` を置き換える

### 3. 起動
```bash
# Android
npm run android

# iOS
npm run ios
```

## 画面構成

| 画面 | ファイル | 説明 |
|------|---------|------|
| オンボーディング | `screens/OnboardingScreen.tsx` | ジャンル/種類/気分/年代の好み入力（4ステップ） |
| スワイプ | `screens/SwipeScreen.tsx` | マッチ率×ポスター表示、左右スワイプ、予告ボタン |
| みたいリスト | `screens/LikedScreen.tsx` | いいね作品一覧、8割消化でリフィル通知、炎ストリーク |
| フレンド | `screens/FriendsScreen.tsx` | LINE/Instagram/X招待、QRコード、ランキング |

## 技術スタック

- **React Native** 0.73 (iOS / Android)
- **TypeScript**
- **Zustand** — 状態管理（prefs, deck, streak, liked）
- **React Navigation** — Stack + BottomTabs
- **TMDB API** — ポスター画像取得（無料）
- **AsyncStorage** — ストリーク/好みの永続化
- **react-native-qrcode-svg** — QRコード生成

## 炎ストリークの仕組み

1. 「みたいリスト」の「〇〇で観る」ボタンをタップ
2. `markOpened()` が呼ばれ、`triggerStreak()` が発火
3. その日まだ炎が点いていなければ `streakCount + 1`
4. `FirePopup` がアニメーション付きで表示
5. `AsyncStorage` にストリーク数を保存

## 作品データについて

`src/constants/movies.ts` に21本収録（映画14本・ドラマ4本・アニメ3本）。
実際のポスター画像はアプリ起動後に TMDB API から自動取得します。

## 今後の拡張

- Firebase Auth + Firestore でフレンド機能を実装
- TMDB の人気作品 API を使って作品を自動追加
- プッシュ通知でストリーク継続を促す
- レビュー投稿・シェア機能
