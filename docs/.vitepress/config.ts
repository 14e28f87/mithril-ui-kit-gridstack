import { defineConfig } from "vitepress";
import { withMermaid } from "vitepress-plugin-mermaid";
import { fileURLToPath } from "node:url";
import path from "node:path";

const __dirname = path.dirname(fileURLToPath(import.meta.url));

export default withMermaid(
  defineConfig({
    title: "Mithril UI Kit GridStack",
    description: "Mithril UI Kit GridStack add-on documentation",
    lang: "ja-JP",
    base: "/mithril-ui-kit-gridstack/",
    lastUpdated: true,
    cleanUrls: true,
    mermaid: {},
    vite: {
      esbuild: {
        jsx: "transform",
        jsxFactory: "m",
        jsxFragment: "m.fragment",
      },
      resolve: {
        alias: {
          "mithril-ui-kit-gridstack": path.resolve(__dirname, "../../src/index.ts"),
        },
      },
      ssr: {
        noExternal: [
          "mithril",
          "mithril-ui-kit",
          "mithril-ui-kit-gridstack",
          "classnames",
          "gridstack",
        ],
      },
    },
    themeConfig: {
      nav: [
        { text: "Home", link: "/" },
        { text: "Github", link: "https://github.com/14e28f87/mithril-ui-kit-gridstack" },
      ],
      sidebar: [
        {
          text: "Getting Started",
          items: [
            { text: "Installation", link: "/installation" },
            { text: "Styling", link: "/styling" },
          ],
        },
        {
          text: "Components",
          items: [{ text: "GridStack", link: "/GridStack" }],
        },
      ],
      search: {
        provider: "local",
      },
      footer: {
        message: "Mithril UI Kit GridStack Documentation, Released under the MIT License.",
        copyright: "Copyright 2026, K.Tsuru",
      },
    },
  })
);
