---
name: mithril-ui-kit-gridstack-standards
description: "mithril-ui-kit-gridstack の UI コンポーネント実装標準。Use when: GridStack 系UIの追加、作成、改良、変更、修正、リファクタ、既存挙動変更、CSS Modules対応、docs必須更新、live demo必須実装。"
---

# mithril-ui-kit-gridstack UI 実装標準スキル

このスキルは、mithril-ui-kit-gridstack（mithril-ui-kit の GridStack 追加オプション）における
UI コンポーネント作業の標準手順を定義する。
UI コンポーネントの作業では、実装と同時に docs と live demo を必ず更新する。

## いつ使うか

- 新しい UI コンポーネントを追加する
- 既存 UI コンポーネントを作り直す・改良・変更・修正する
- UI の見た目、API、挙動、アクセシビリティを調整する
- gridstack 連携や CSS 設計を見直す

## 最重要ルール

1. UI 実装だけで完了にしない。docs と live demo の更新まで必須
2. docs 作業では mithril-ui-kit-gridstack-docs スキルを必ず併用する
3. 公開 API 変更時は docs の API Reference を同時更新する
4. 既存公開 API 互換は慎重に扱う

## 実装標準

### コンポーネント設計

- 現行 mithril-ui-kit 流儀に合わせ、compound component（`X.Root` / `X.Item` など）を基本にする
- 公開名は `import { X } from "mithril-ui-kit-gridstack"` で使える名前空間オブジェクトにする
- gridstack ライブラリの型・クラスと名前が衝突する場合は別名 import（例: `GridStack as GridStackJS`）

### CSS とスタイル

- コンポーネント固有スタイルは ComponentName.module.scss を基本にする
- TSX 側では import styles from "./ComponentName.module.scss" を使う
- gridstack 標準 CSS はコンポーネント内で import する（利用側に追加 import を強制しない）
- DOM 操作の識別には data-* / gs-* 属性を使い、CSS Modules のハッシュ class を識別子にしない

### Mithril 実装

- JSX ファーストで記述する
- gridstack は命令的 DOM 操作なので、Root のライフサイクル（oncreate/onremove）で
  init / destroy と m.mount / m.mount(null) を確実に対にする
- React Hooks 記法は使わない

### 依存管理

- CDN 依存を増やさず npm バンドルを使う
- docs/demo の import は mithril-ui-kit-gridstack を使う（src 直参照しない）

## 必須ワークフロー

1. 対象コンポーネントの現行 API と利用箇所を確認する
2. src/components 側の実装を更新する
3. 必要なら .module.scss を追加または更新する
4. docs/<Component>.md を作成または更新する
5. docs/demos/<component-kebab-case>/ に live demo tsx を作成または更新する
6. docs 導線を更新する（必要時: docs/.vitepress/config.ts, docs/index.md）
7. docs スキルのチェック項目で検証する
8. build と docs:build を通して最終確認する

## 完了条件

1. UI 実装が完了している
2. docs 本文が更新されている
3. live demo が更新されている
4. API 変更が docs に反映されている
5. docs ルートで表示確認できる
6. build と docs:build が通る

## 関連スキル

- docs 作成標準: ../mithril-ui-kit-gridstack-docs/SKILL.md
- コメント方針: ../typescript-code-comments/SKILL.md
- SCSS コメント: ../scss-code-comments/SKILL.md
