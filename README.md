# カラー剤 混合シミュレーター

全部AI・適当

カラー剤の混合結果をリアルタイムでシミュレートするWebアプリケーション。Lab色空間を使用した正確な色の混合計算を実現。

## 🎨 機能

- **リアルタイム混色計算**: Lab色空間による正確な色の混合
- **重さ調整**: 各カラー剤の重さ（g）をスライダーで調整
- **複数カラー対応**: 最大5色まで混合可能
- **レスポンシブデザイン**: モバイルとデスクトップの両方に対応

## 🚀 技術スタック

- **React 19** - UIフレームワーク
- **Vite** - 高速ビルドツール
- **Tailwind CSS** - スタイリング
- **culori** - 色空間計算ライブラリ
- **Framer Motion** - アニメーション
- **shadcn/ui** - UIコンポーネント

## 🛡️ セキュリティ

- ✅ XSS攻撃対策済み
- ✅ 依存パッケージの脆弱性: なし（`npm audit`で確認済み）
- ✅ クライアントサイドのみ（サーバーサイド処理なし）
- ✅ 外部API不使用
- ✅ ユーザーデータの外部送信なし

## 📦 開発

### セットアップ

```bash
# 依存関係のインストール
npm ci

# 開発サーバー起動
npm run dev
```

### ビルド

```bash
# 本番用ビルド
npm run build

# プレビュー
npm run preview
```

## 🌐 GitHub Pages デプロイ

### 自動デプロイ（推奨）

1. GitHubリポジトリの Settings → Pages
2. Source: **GitHub Actions** を選択
3. `main`ブランチにpushすると自動デプロイ

### 手動デプロイ

```bash
npm run build
# dist/フォルダをgh-pagesブランチにpush
```

## 📄 ライセンス

MIT

## 🔧 開発環境

- Node.js: LTS版推奨
- ブラウザ: モダンブラウザ（Chrome, Firefox, Safari, Edge）
