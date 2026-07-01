/** @jsx m */
import m from "mithril";
import { GridStack, type GridStackController } from "mithril-ui-kit-gridstack";

const COLORS = ["#3b82f6", "#10b981", "#ef4444", "#8b5cf6", "#f59e0b", "#0ea5e9"];

export function setup(el: HTMLElement): void {
	let controller: GridStackController | null = null;
	let count = 0;

	function tile(label: string) {
		return m(
			"div",
			{
				style: {
					height: "100%",
					display: "flex",
					alignItems: "center",
					justifyContent: "center",
					borderRadius: "8px",
					color: "#fff",
					fontWeight: "600",
					background: COLORS[count % COLORS.length],
					userSelect: "none",
				},
			},
			label,
		);
	}

	const btnStyle = {
		padding: "6px 12px",
		marginRight: "8px",
		marginBottom: "12px",
		border: "1px solid var(--bs-border-color, #ccc)",
		borderRadius: "6px",
		background: "var(--bs-body-bg, #fff)",
		cursor: "pointer",
	};

	m.mount(el, {
		view() {
			return m("div", [
				m("div", [
					m(
						"button",
						{
							style: btnStyle,
							onclick: () => {
								if (!controller) return;
								count += 1;
								controller.addItem({
									layout: { w: 3, h: 2 },
									content: tile(`Widget ${count}`),
								});
							},
						},
						"ウィジェット追加",
					),
					m(
						"button",
						{
							style: btnStyle,
							onclick: () => {
								controller?.removeAll();
								count = 0;
							},
						},
						"すべて削除",
					),
				]),
				m(GridStack.Root, {
					options: { column: 12, cellHeight: 72, margin: 6 },
					onReady: (c: GridStackController) => {
						controller = c;
					},
				}),
			]);
		},
	});
}
