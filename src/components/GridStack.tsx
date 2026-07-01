/** @jsx m */
/**
 * @fileoverview
 * GridStack — gridstack.js を Mithril の仮想 DOM と橋渡しする compound component。
 *
 * ドラッグ＆ドロップでウィジェットを再配置できるダッシュボード型レイアウトを提供する。
 * 現行 mithril-ui-kit 流儀に合わせ、`GridStack.Root` / `GridStack.Item` の宣言的 API で記述する。
 * gridstack 自体は命令的に DOM を操作するため、Root が子の `Item` を内省して
 * 各ウィジェットへ Mithril コンテンツをマウントする。
 *
 * @example
 * ```tsx
 * <GridStack.Root options={{ column: 12, cellHeight: 80 }}>
 *   <GridStack.Item layout={{ x: 0, y: 0, w: 4, h: 2 }}>
 *     <Card.Root>...</Card.Root>
 *   </GridStack.Item>
 *   <GridStack.Item layout={{ x: 4, y: 0, w: 4, h: 2 }}>
 *     <div>パネル B</div>
 *   </GridStack.Item>
 * </GridStack.Root>
 * ```
 *
 * @module GridStack
 */
/** @jsx m */
import m from "mithril";
import classNames from "classnames";
import {
	GridStack as GridStackJS,
	type GridStackOptions,
	type GridStackWidget as GridStackWidgetOptions,
} from "gridstack";
import "gridstack/dist/gridstack.css";
import styles from "./GridStack.module.scss";

export type { GridStackOptions, GridStackWidgetOptions };

/**
 * `controller.addItem` に渡すウィジェット定義です。
 */
export interface GridStackItemInput {
	/** GridStack レイアウト設定 (x, y, w, h, id, ...) */
	layout?: GridStackWidgetOptions;
	/** ウィジェット内部に描画する Mithril コンテンツ */
	content: m.Children;
}

/**
 * 親コンポーネントが利用できる GridStack の操作 API です。
 *
 * `GridStack.Root` の `onReady` コールバックで受け取り、
 * 初期化後にウィジェットを動的に追加・削除できます。
 */
export interface GridStackController {
	/** ウィジェットを追加し、割り当てられた id を返します */
	addItem(input: GridStackItemInput): string;
	/** 指定 id のウィジェットを Mithril アンマウントしてから除去します */
	removeItem(id: string): void;
	/** すべてのウィジェットを Mithril アンマウントしてから除去します */
	removeAll(): void;
}

/**
 * `GridStack.Root` に渡せる属性です。
 */
export interface GridStackRootAttrs {
	/** gridstack の初期オプション */
	options?: GridStackOptions;
	/** 初期化後の gridstack インスタンスを親に渡すコールバック */
	onInit?: (grid: GridStackJS) => void;
	/** 初期化後の操作 API を親に渡すコールバック */
	onReady?: (controller: GridStackController) => void;
	/** 追加クラス */
	class?: string;
	/** インラインスタイル */
	style?: Record<string, string>;
}

/**
 * `GridStack.Item` に渡せる属性です。children がウィジェットの中身になります。
 */
export interface GridStackItemAttrs {
	/** GridStack レイアウト設定 (x, y, w, h, id, ...) */
	layout?: GridStackWidgetOptions;
	/** 追加クラス（現状は内部処理用に予約） */
	class?: string;
}

/* ─── マーカークラス ─── */
/**
 * GridStack 上に配置する 1 ウィジェットを宣言するマーカーコンポーネントです。
 *
 * 実体は描画されず、`GridStack.Root` が子として内省して gridstack へ橋渡しします。
 */
class GridStackItem implements m.ClassComponent<GridStackItemAttrs> {
	static __gridStackRole = "item" as const;
	view() {
		return null;
	}
}

interface CollectedItem {
	layout: GridStackWidgetOptions;
	content: m.Children;
}

/**
 * gridstack インスタンスを保持し、子 `Item` を gridstack ウィジェットへ橋渡しする
 * ルートコンポーネントです。
 *
 * 注意:
 * - mounted はインスタンスごとに保持し、複数グリッド間で干渉しないようにします。
 * - children は oncreate 時点のスナップショットとして扱います。動的更新は
 *   `onReady` で受け取る controller を使います。
 */
class GridStackRoot implements m.ClassComponent<GridStackRootAttrs> {
	private grid: GridStackJS | null = null;
	private mounted = new Map<string, HTMLElement>();

	public oncreate(vnode: m.VnodeDOM<GridStackRootAttrs>) {
		const el = vnode.dom as HTMLElement;

		// 初回ロード時のアニメーションは不自然なので無効で初期化し、
		// ロード完了後に有効化して Drag&Drop のアニメーションを活かす。
		this.grid = GridStackJS.init(
			{
				cellHeight: 80,
				animate: false,
				...vnode.attrs.options,
			},
			el,
		);

		for (const item of this.collectItems(vnode.children)) {
			this.addItem({ layout: item.layout, content: item.content });
		}

		// ※ 描画サイクルを待つために setTimeout を使うのが確実
		setTimeout(() => {
			this.grid?.setAnimation(true);
		}, 0);

		vnode.attrs.onInit?.(this.grid);
		vnode.attrs.onReady?.({
			addItem: (input: GridStackItemInput) => this.addItem(input),
			removeItem: (id: string) => this.removeItem(id),
			removeAll: () => this.removeAll(),
		});
	}

	public onremove() {
		for (const [id, el] of this.mounted) {
			m.mount(el, null);
			this.mounted.delete(id);
		}

		if (this.grid) {
			this.grid.destroy(true);
			this.grid = null;
		}
	}

	/** children から `GridStack.Item` を抽出します。 */
	private collectItems(children: m.Children): CollectedItem[] {
		const arr = (Array.isArray(children) ? (children as any[]) : [children]).flat(Infinity);
		const items: CollectedItem[] = [];

		for (const child of arr) {
			if (child && typeof child === "object" && "tag" in child) {
				const tag = (child as m.Vnode<any>).tag as any;
				if (tag?.__gridStackRole === "item") {
					const cv = child as m.Vnode<GridStackItemAttrs>;
					items.push({
						layout: cv.attrs?.layout ?? {},
						content: cv.children,
					});
				}
			}
		}

		return items;
	}

	/** ウィジェットを gridstack に追加し、内容を Mithril でマウントします。 */
	private addItem(input: GridStackItemInput): string {
		const layout = input.layout ?? {};
		const id =
			layout.id ?? `gs-${Date.now()}-${Math.random().toString(36).slice(2, 7)}`;

		if (!this.grid) return String(id);

		const opts: GridStackWidgetOptions = { ...layout, id, content: "" };
		const gridEl = this.grid.addWidget(opts);
		const contentEl = gridEl.querySelector(
			".grid-stack-item-content",
		) as HTMLElement | null;
		if (!contentEl) return String(id);

		const content = input.content;
		m.mount(contentEl, { view: () => content });
		this.mounted.set(String(id), contentEl);
		return String(id);
	}

	/** 指定 id のウィジェットを Mithril アンマウントしてから gridstack から除去します。 */
	private removeItem(id: string): void {
		if (!this.grid) return;

		const el = this.mounted.get(id);
		if (el) {
			m.mount(el, null);
			this.mounted.delete(id);
		}

		const gridItem = this.grid.el.querySelector(`[gs-id="${id}"]`);
		if (gridItem) {
			this.grid.removeWidget(gridItem as HTMLElement, true);
		}
	}

	/** すべてのウィジェットを Mithril アンマウントしてから gridstack から除去します。 */
	private removeAll(): void {
		if (!this.grid) return;

		for (const [id, el] of this.mounted) {
			m.mount(el, null);
			this.mounted.delete(id);
		}

		this.grid.removeAll(true);
	}

	public view(vnode: m.Vnode<GridStackRootAttrs>) {
		const { class: className, style } = vnode.attrs;
		return (
			<div class={classNames("grid-stack", styles.root, className)} style={style}></div>
		);
	}
}

/**
 * GridStack コンポーネント名前空間
 *
 * @example
 * ```tsx
 * import { GridStack } from "mithril-ui-kit-gridstack";
 *
 * <GridStack.Root>
 *   <GridStack.Item layout={{ x: 0, y: 0, w: 4, h: 2 }}>パネル A</GridStack.Item>
 * </GridStack.Root>
 * ```
 */
export const GridStack = {
	Root: GridStackRoot,
	Item: GridStackItem,
} as const;

export { GridStackRoot };
