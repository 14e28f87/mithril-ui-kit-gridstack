# スタイリングとテーマ設定

## 概要

`mithril-ui-kit-gridstack` は gridstack 標準の CSS（`gridstack/dist/gridstack.css`）を
コンポーネント内部で自動的に読み込みます。利用側で別途 CSS を import する必要はありません。

グリッドの見た目（セル高さ・カラム数・マージンなど）は、`GridStack.Root` の `options` に
gridstack のオプションを渡して調整します。

```tsx
<GridStack.Root
  options={{
    column: 12,
    cellHeight: 96,
    margin: 8,
  }}
>
  ...
</GridStack.Root>
```

## ウィジェット内部のスタイル

各 `GridStack.Item` の children は通常の Mithril コンテンツです。
`mithril-ui-kit` のコンポーネント（`Card` など）をそのまま配置できます。

`mithril-ui-kit` 本体のテーマ設定（`--bs-*` / `--muk-*` の 2 段フォールバック）は
[mithril-ui-kit のスタイリングガイド](https://14e28f87.github.io/mithril-ui-kit/styling)
を参照してください。

## gridstack のクラス

- `.grid-stack` — ルートコンテナ（`GridStack.Root` が自動付与）
- `.grid-stack-item` — 各ウィジェット
- `.grid-stack-item-content` — ウィジェットの中身（ここに Mithril コンテンツがマウントされます）

これらは gridstack が管理するクラスです。独自の見た目を当てたい場合は、
`GridStack.Root` に `class` を渡してスコープを切ったうえで上書きしてください。
