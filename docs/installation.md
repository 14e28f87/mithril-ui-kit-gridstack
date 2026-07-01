# Mithril UI Kit GridStack とは?

Mithril UI Kit GridStack は、[mithril-ui-kit](https://github.com/14e28f87/mithril-ui-kit) に
追加できる **オプションのグリッドレイアウト UI** です。
正式なパッケージ名は `mithril-ui-kit-gridstack` です。

[gridstack.js](https://gridstackjs.com/) をベースに、ドラッグ＆ドロップで並べ替え・リサイズできる
ダッシュボード型レイアウトを、Mithril の仮想 DOM と橋渡しします。

# セットアップガイド

GitHub リポジトリから直接導入できます。

~~~bash
npm install git+https://github.com/14e28f87/mithril-ui-kit-gridstack.git
~~~

現時点で npm registry へは登録されていません。`mithril-ui-kit` 本体も依存として導入されます。

## 使用方法

~~~tsx
import m from "mithril";
import { GridStack } from "mithril-ui-kit-gridstack";

const Dashboard = {
  view() {
    return (
      <GridStack.Root options={{ column: 12, cellHeight: 80 }}>
        <GridStack.Item layout={{ x: 0, y: 0, w: 4, h: 2 }}>
          <div>パネル A</div>
        </GridStack.Item>
        <GridStack.Item layout={{ x: 4, y: 0, w: 4, h: 2 }}>
          <div>パネル B</div>
        </GridStack.Item>
      </GridStack.Root>
    );
  },
};
~~~

`GridStack.Item` の `layout` に gridstack のレイアウト設定（`x` / `y` / `w` / `h` / `id` など）を渡します。
children がそのままウィジェットの中身として描画されます。
