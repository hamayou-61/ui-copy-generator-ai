# UI Copy Generator AI

Figma 上の UI テキストをAI活用して改善・生成する Figma プラグインです。

![Figma Plugin](https://img.shields.io/badge/Figma-Plugin-F24E1E?logo=figma&logoColor=white)
![TypeScript](https://img.shields.io/badge/TypeScript-5.0-3178C6?logo=typescript&logoColor=white)
![OpenAI](https://img.shields.io/badge/OpenAI-GPT--4.1--mini-412991?logo=openai&logoColor=white)

## 機能

- **AI によるテキスト生成**: 選択したテキストレイヤーに対して、複数の改善案を自動生成
- **種類別の最適化**: ラベル、ボタン、見出し、説明文、通知、エラーメッセージなど、用途に応じた最適なコピーを提案
- **カスタム指示**: 「もっと短く」「フォーマルに」など、追加の指示でより細かな調整が可能
- **ワンクリック適用**: 生成された候補をクリックするだけで Figma に反映
- **多言語対応**: 日本語・英語 UI に対応（テキスト生成は元のテキストの言語を自動判別）

## 🚀 インストール

### 前提条件

- [Node.js](https://nodejs.org) v22 以上
- [Figma デスクトップアプリ](https://figma.com/downloads/)
- [OpenAI API キー](https://platform.openai.com/api-keys)

### セットアップ

```bash
# リポジトリをクローン
git clone https://github.com/your-username/ui-copy-generator-ai.git
cd ui-copy-generator-ai

# 依存関係をインストール
npm install

# プラグインをビルド
npm run build
```

### Figma へのインストール

1. Figma デスクトップアプリを開く
2. クイックアクション（`Cmd/Ctrl + /`）で「Import plugin from manifest…」を検索して実行
3. プロジェクトルートの `manifest.json` を選択

## 使い方

1. **プラグインを起動**: Figma のプラグインメニューから「UI Copy Generator AI」を選択
2. **API キーを設定**: 初回起動時に OpenAI API キーを入力（ローカルにのみ保存されます）
3. **テキストを選択**: Figma 上でテキストレイヤーを1つ選択
4. **種類を選択**: テキストの用途（ボタン、見出しなど）を選択
5. **生成**: 「テキスト案を生成する」をクリック
6. **適用**: 気に入った候補をクリックして Figma に反映

## 開発

### 開発用コマンド

```bash
# ウォッチモードでビルド
npm run watch

# リント
npm run lint

# リント + 自動修正
npm run lint:fix

# フォーマット
npm run format

# 全チェック（リント + フォーマット）
npm run check
```

### プロジェクト構成

```
src/
├── main.ts              # Figma Plugin API のエントリーポイント
├── ui.tsx               # UI のエントリーポイント
├── types.ts             # 型定義・イベント定数
├── components/          # UI コンポーネント
│   ├── ApiKeySetup.tsx     # API キー設定画面
│   ├── CandidateList.tsx   # 候補リスト表示
│   ├── LanguageSwitcher.tsx # 言語切替
│   ├── LoadingScreen.tsx   # ローディング画面
│   ├── MainView.tsx        # メイン画面
│   └── SelectionPreview.tsx # 選択テキストプレビュー
├── hooks/
│   └── usePluginState.ts   # プラグイン状態管理フック
└── i18n/                # 国際化（i18n）
    ├── index.ts
    ├── LanguageContext.tsx
    └── translations.ts
```

## 技術スタック

- [Create Figma Plugin](https://yuanqing.github.io/create-figma-plugin/) - Figma プラグイン開発フレームワーク
- [OpenAI API](https://platform.openai.com/) - GPT-4.1-mini によるテキスト生成
- [Biome](https://biomejs.dev/) - リンター・フォーマッター

## 関連リンク

- [Create Figma Plugin ドキュメント](https://yuanqing.github.io/create-figma-plugin/)
- [Figma Plugin API ドキュメント](https://figma.com/plugin-docs/)
