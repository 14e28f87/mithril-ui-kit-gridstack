/** @jsx m */
import m from "mithril";
import { GridStack } from "mithril-ui-kit-gridstack";

/** ウィジェット内部に表示するシンプルなパネル */
function Panel(): m.Component<{ title: string; color: string }> {
	return {
		view({ attrs }) {
			return (
				<div
					style={{
						height: "100%",
						display: "flex",
						alignItems: "center",
						justifyContent: "center",
						borderRadius: "8px",
						color: "#fff",
						fontWeight: "600",
						background: attrs.color,
						userSelect: "none",
					}}
				>
					{attrs.title}
				</div>
			);
		},
	};
}

export function setup(el: HTMLElement): void {
	m.mount(el, {
		view() {
			return (
				<GridStack.Root options={{ column: 12, cellHeight: 72, margin: 6 }}>
					<GridStack.Item layout={{ x: 0, y: 0, w: 4, h: 2 }}>
						<Panel title="Sales" color="#3b82f6" />
					</GridStack.Item>
					<GridStack.Item layout={{ x: 4, y: 0, w: 4, h: 2 }}>
						<Panel title="Traffic" color="#10b981" />
					</GridStack.Item>
					<GridStack.Item layout={{ x: 8, y: 0, w: 4, h: 2 }}>
						<Panel title="Errors" color="#ef4444" />
					</GridStack.Item>
					<GridStack.Item layout={{ x: 0, y: 2, w: 8, h: 3 }}>
						<Panel title="Chart" color="#8b5cf6" />
					</GridStack.Item>
					<GridStack.Item layout={{ x: 8, y: 2, w: 4, h: 3 }}>
						<Panel title="Activity" color="#f59e0b" />
					</GridStack.Item>
				</GridStack.Root>
			);
		},
	});
}
