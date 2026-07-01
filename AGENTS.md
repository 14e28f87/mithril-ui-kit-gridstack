# Project Guidelines - mithril-ui-kit-gridstack

## Overview

[Mithril.js](https://mithril.js.org/) 用 UI コンポーネントライブラリ [mithril-ui-kit](https://github.com/14e28f87/mithril-ui-kit) の
**追加オプション**パッケージです。[gridstack](https://gridstackjs.com/) によるドラッグ＆ドロップ対応の
グリッド/ダッシュボードレイアウトを提供します。ESM パッケージ + バンドル SCSS + [VitePress](https://vitepress.dev/) docs。

- 正式名称 / 公式 import 名: `mithril-ui-kit-gridstack`
- 公開 API の理想形: `import { GridStack } from "mithril-ui-kit-gridstack"`
- 本体ライブラリ `mithril-ui-kit` を dependency として利用する

## Language & Conventions

- 言語: TypeScript (strict, ES2020, ESM)。`package.json` は `"type": "module"`
- 相対 import は拡張子付き（`./foo.js`）。省略すると `tsc` ESM 出力の `dist/` が実行時に壊れる
- 日本語: コメント・ドキュメントは日本語で書く
- UI フレームワーク: Mithril.js。React Hooks は使わない
- jsxFactory: `m`, jsxFragment: `m.fragment`、描画は JSX ファースト
- スタイル: SCSS + CSS Modules（`ComponentName.module.scss`）。`scripts/copy-styles.ts` が `dist/` へコピー
- compound component（`X.Root` / `X.Item`）を基本にする。`Card.tsx` 相当の名前空間オブジェクト + マーカークラス方式
- gridstack ライブラリと型/クラス名が衝突する場合は別名 import（例: `GridStack as GridStackJS`）

## Entry Points

- ルート: `src/index.ts` → `dist/index.js`
- コンポーネント: `src/components/index.ts` → `dist/components/index.js`
- 公開コンポーネント/型はこれらの barrel から re-export する

## Build & Dev Commands

- ライブラリビルド: `npm run build`（`tsc` → `npm run copy-styles`）
- SCSS コピー: `npm run copy-styles`
- 監視ビルド: `npm run watch`（alias `npm run dev`）
- docs 開発サーバー: `npm run docs:dev`（VitePress, port 6172, Mermaid 対応）
- docs ビルド/プレビュー/デプロイ: `npm run docs:build` / `docs:preview` / `docs:deploy`

テスト/Lint スクリプトは未導入。`npm test` を前提にしない。表示確認は Playwright MCP で行う。

## Critical Workflow Rules

- UI コンポーネントの追加・作成・改良・変更・修正・リファクタでは、必ず `mithril-ui-kit-gridstack-standards` スキルを基準に作業する
- UI を変更したら docs 更新は必須。省略して完了扱いにしない
- docs 更新時は対象コンポーネントの live demo 実装を必須とする
- docs 作成・更新の具体手順は `mithril-ui-kit-gridstack-docs` スキルを参照する
- UI 実装だけ完了して docs と demo が未更新なら、タスクは未完了扱い

## Skill Activation Guide

- UI 実装全般（追加/作成/改良/変更/修正/リファクタ）: `mithril-ui-kit-gridstack-standards`
- docs 作成・更新（概要/Usage/API Reference/live demo/導線更新）: `mithril-ui-kit-gridstack-docs`
- TypeScript/TSX コメント（JSDoc、@example、公開 API コメント）: `typescript-code-comments`
- SCSS コメント（.module.scss の先頭コメント、セクション見出し）: `scss-code-comments`
- 複数領域にまたがる作業では該当スキルを併用する

## Required Deliverables For UI Changes

1. `src/components` 側の実装更新
2. `docs/<Component>.md` の作成または更新
3. `docs/demos/<component-kebab-case>/` の live demo tsx 作成または更新
4. `docs/.vitepress/config.ts` または `docs/index.md` の導線更新（必要時）
5. `docs:dev` で preview 動作確認、`docs:build` でビルド確認

## File Structure

```
src/                 # TypeScript ソース（components/GridStack.tsx ほか）
docs/                # VitePress ドキュメントとデモ（demos/<kebab>/*.tsx）
scripts/             # copy-styles.ts / deploy-docs.ts
.github/skills/      # Copilot 用スキル定義
dist/                # ビルド出力（git 管理外）
```

## Pitfalls

- SCSS 変更後は `npm run copy-styles`（または `npm run build`）を再実行する。`tsc --watch` は SCSS を拾わない
- gridstack の命令的 DOM 操作は Root のライフサイクルで init/destroy と m.mount/m.mount(null) を必ず対にする
- docs の live demo は Shadow DOM で隔離される。node_modules 由来の global CSS（gridstack 等）は
  `docs/.vitepress/theme/MithrilDemo.vue` の `isDemoStyleId` が拾うキーワードに合致させる
- docs / demo の import 名は必ず `mithril-ui-kit-gridstack`（src 直参照しない）

## Documentation

- 入口: [docs/index.md](docs/index.md)
- 導入: [docs/installation.md](docs/installation.md)
- スタイリング: [docs/styling.md](docs/styling.md)
- スキル定義: [.github/skills](.github/skills)
