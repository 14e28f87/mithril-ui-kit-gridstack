# Mithril UI Kit GridStack

[![License: MIT](https://img.shields.io/badge/License-MIT-yellow.svg)](LICENSE)

Mithril UI Kit GridStack は、`mithril-ui-kit` に追加して使う GridStack ベースのオプション UI パッケージです。
ドラッグ＆ドロップで配置を変えられるダッシュボードやグリッドレイアウトを、Mithril.js らしい書き方で扱えます。

`GridStack.Root` / `GridStack.Item` の compound component API で、現行の `mithril-ui-kit` に合わせた使い心地を目指しています。

## できること

- `mithril-ui-kit` に後付けできる GridStack レイアウトを提供します。
- 画面上のウィジェットをドラッグやリサイズで調整できます。
- docs と live demo で使い方を確認できます。

## 使用方法

### インストール

```bash
npm install git+https://github.com/14e28f87/mithril-ui-kit-gridstack.git
```

### 使い方

```tsx
import m from "mithril";
import { GridStack } from "mithril-ui-kit-gridstack";

const Dashboard = {
  view() {
    return (
      <GridStack.Root options={{ column: 12, cellHeight: 80 }}>
        <GridStack.Item layout={{ x: 0, y: 0, w: 4, h: 2 }}>
          <div>Panel A</div>
        </GridStack.Item>
        <GridStack.Item layout={{ x: 4, y: 0, w: 4, h: 2 }}>
          <div>Panel B</div>
        </GridStack.Item>
      </GridStack.Root>
    );
  }
};
```

利用できる API や詳細は docs を参照してください。

## 開発者向けガイド

### リポジトリの取得

```bash
git clone https://github.com/14e28f87/mithril-ui-kit-gridstack.git
cd mithril-ui-kit-gridstack
```

### 各種 開発コマンド

```bash
npm install
npm run build
npm run dev
npm run docs:dev
npm run docs:build
```

## ドキュメント

公式ドキュメントは次の URL にあります。

https://14e28f87.github.io/mithril-ui-kit-gridstack/

## ライセンス

本プロジェクトは MIT ライセンスの下で公開されています。詳細は [LICENSE](LICENSE) を参照してください。
