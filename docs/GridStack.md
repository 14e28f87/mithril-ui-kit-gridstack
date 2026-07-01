# GridStack

<script setup>
import { setup as basicDemo } from './demos/grid-stack/basic'
import { setup as dynamicDemo } from './demos/grid-stack/dynamic'

import basicCode from './demos/grid-stack/basic.tsx?raw'
import dynamicCode from './demos/grid-stack/dynamic.tsx?raw'
</script>

## 概要

`GridStack` は [gridstack.js](https://gridstackjs.com/) を Mithril の仮想 DOM と橋渡しする
compound component です。ドラッグ＆ドロップで並べ替え・リサイズできるダッシュボード型レイアウトを、
宣言的な `GridStack.Root` / `GridStack.Item` の記述で構築できます。

`mithril-ui-kit` の追加オプションとして独立配布されており、各ウィジェットの中身には
`mithril-ui-kit` の任意のコンポーネントを配置できます。

以下のサブコンポーネントで構成されます:

- `GridStack.Root` — gridstack インスタンスを保持するルートコンテナ
- `GridStack.Item` — 個々のウィジェット。`layout` に配置を、children に中身を指定する

## Usage 使用例

### 基本

`GridStack.Item` の `layout` に配置（`x` / `y` / `w` / `h`）を指定します。
ウィジェットはドラッグで移動、右下ハンドルでリサイズできます。

<MithrilDemo :setup="basicDemo" :code="basicCode" />

### 動的な追加・削除（controller）

`GridStack.Root` の `onReady` で受け取る `controller` を使うと、
初期化後にウィジェットを動的に追加・削除できます。

<MithrilDemo :setup="dynamicDemo" :code="dynamicCode" />

## API Reference

### GridStack.Root Props

| Props | Type | Default | Description |
| --- | --- | --- | --- |
| `options` | `GridStackOptions` | `{ cellHeight: 80, animate: false }` | gridstack の初期オプション。`column` / `cellHeight` / `margin` などを指定します |
| `onInit` | `(grid: GridStack) => void` | — | 初期化直後に gridstack インスタンスを受け取るコールバックです |
| `onReady` | `(controller: GridStackController) => void` | — | 初期化直後に操作 API（controller）を受け取るコールバックです |
| `class` | `string` | — | ルート要素に付与する追加クラスです |
| `style` | `Record<string, string>` | — | ルート要素に付与するインラインスタイルです |

### GridStack.Item Props

| Props | Type | Default | Description |
| --- | --- | --- | --- |
| `layout` | `GridStackWidgetOptions` | `{}` | gridstack のレイアウト設定（`x` / `y` / `w` / `h` / `id` など）です |
| children | `m.Children` | — | ウィジェット内部に描画する Mithril コンテンツです |

### GridStackController

`onReady` で受け取る操作 API です。

| Method | Signature | Description |
| --- | --- | --- |
| `addItem` | `(input: { layout?, content }) => string` | ウィジェットを追加し、割り当てられた id を返します |
| `removeItem` | `(id: string) => void` | 指定 id のウィジェットを除去します |
| `removeAll` | `() => void` | すべてのウィジェットを除去します |

## 補足

- gridstack 標準 CSS（`gridstack/dist/gridstack.css`）はコンポーネント内部で自動読み込みされます。
- 初回ロード時はアニメーションを無効化し、描画後に有効化することで、ロード直後の不自然な動きを避けています。
- `GridStack.Item` の children は `oncreate` 時点のスナップショットとして扱われます。
  初期化後に内容を入れ替える場合は `onReady` の `controller` を使ってください。
