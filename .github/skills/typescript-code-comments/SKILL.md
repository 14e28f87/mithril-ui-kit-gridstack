---
name: typescript-code-comments
description: "ソースコードにコメントを書く。Use when: コメントを追加したい、JSDocを書きたい、ドキュメントコメントを入れたい、コードの説明を追加したい、使用例を書きたい"
---

# コードコメント追加スキル

このプロジェクトのコメントスタイルに沿って、TypeScript/TSX ファイルにコメントを追加する。

このスキルは TypeScript/TSX 専用であり、SCSS のコメント記述は対象外とする。

## コメントの基本方針

- **言語:** 日本語で書く
- **スタイル:** JSDoc 形式 (`/** ... */`) を使う
- **粒度:** クラス・関数・型・複雑なロジックにはコメントを書く
- **使用例:** クラスや公開関数には `@example` で使い方を示す

---

## スタイルガイド

### 1. 型・インターフェース

インターフェースのプロパティには `/** インラインコメント */` を使う:

```tsx
export interface GridStackItemInput {
    /** GridStack レイアウト設定 (x, y, w, h, id, ...) */
    layout?: GridStackWidgetOptions;
    /** ウィジェット内部に描画する Mithril コンテンツ */
    content: m.Children;
}
```

### 2. クラス

```tsx
/**
 * gridstack インスタンスを保持し、子 Item を gridstack ウィジェットへ橋渡しする
 * ルートコンポーネントです。
 *
 * 注意:
 * - mounted はインスタンスごとに保持し、複数グリッド間で干渉しないようにします。
 *
 * @example
 * <GridStack.Root>
 *   <GridStack.Item layout={{ x: 0, y: 0, w: 4, h: 2 }}>A</GridStack.Item>
 * </GridStack.Root>
 */
class GridStackRoot implements m.ClassComponent<GridStackRootAttrs> {
    ...
}
```

### 3. パブリックメソッド・スタティックメソッド

```tsx
/**
 * @function addItem
 * @description
 * ウィジェットを gridstack に追加し、内容を Mithril でマウントします。
 *
 * @param {GridStackItemInput} input - レイアウトと中身
 * @returns {string} 割り当てられた id
 */
private addItem(input: GridStackItemInput): string {
    ...
}
```

### 4. ライフサイクルメソッド

Mithril のライフサイクル (`oninit`, `oncreate`, `onbeforeupdate`, `onremove`) には簡潔なコメントを書く:

```tsx
oncreate(vnode: m.VnodeDOM<MyAttrs>) {
    // DOM が作成された直後に gridstack を初期化する
    this.grid = GridStackJS.init({ ... }, vnode.dom as HTMLElement);
}
```

### 5. インラインコメント（`//`）

```tsx
// 初回ロード時のアニメーションは不自然なので無効で初期化し、
// ロード完了後に有効化して Drag&Drop のアニメーションを活かす。
this.grid = GridStackJS.init({ animate: false, ...opts }, el);

// ※ 描画サイクルを待つために setTimeout を使うのが確実
setTimeout(() => { this.grid?.setAnimation(true); }, 0);
```

「何をしているか」ではなく **「なぜそうしているか」** を書くのがポイント。

---

## 手順

1. **対象を特定する**: コメントが不足しているクラス・関数・型を確認する
2. **スタイルを選ぶ**: 上のガイドから対象に合ったスタイルを選ぶ
3. **日本語で書く**: 説明は日本語。`@param`, `@returns` タグは英語、説明は日本語
4. **使用例を書く**: `@example` でリアルなコード例を書く
5. **インラインコメントを添える**: 「なぜそうしているか」分からない箇所に `//` を追加する

---

## 参考ファイル（このプロジェクトの実例）

- `src/components/GridStack.tsx`
