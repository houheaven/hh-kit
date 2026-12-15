
/* eslint-disable arrow-body-style */

import path from "path";
import { readdirSync, readFileSync, writeFileSync } from "fs";
import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";
import dts from "vite-plugin-dts";
import { libInjectCss } from "vite-plugin-lib-inject-css";
import { visualizer } from "rollup-plugin-visualizer";

// src 下每个目录就是一个组件，各自作为独立入口打包，使用方才能只引入用到的组件
const componentsBlackList = ["hooks"];
const components = readdirSync("src", { withFileTypes: true })
  .filter(item => item.isDirectory() && !componentsBlackList.includes(item.name))
  .map(item => item.name);

// Vite v8 要求 assetFileNames 使用同一套资源命名规则
interface AssetFileNamesInfo {
  names: string[];
}
const assetFileNames = (info: AssetFileNamesInfo): string => {
  const name = info.names[0]?.replace(/.css$/u, "");
  return components.includes(name) ? `${name}/style.css` : "[name][extname]";
};

export default defineConfig({
  plugins: [
    react(),
    // 自动在每个 entry chunk 顶部注入 `import "./style.css"`,消费方只需引组件即可
    libInjectCss(),
    dts({ include: ["src"] }),
    {
      // 合并出全量样式 dist/style.css，供不经打包器处理样式的场景（如 SSR）手动引入
      name: "merge-style",
      closeBundle(): void {
        writeFileSync("dist/style.css", components.map(name => readFileSync(`dist/${name}/style.css`, "utf8")).join(""));
      },
    },
    // build 后生成 dist/stats.html，展示每个 chunk / 依赖的字节占比
    visualizer({
      filename: "dist/stats.html",
      gzipSize: true,
      brotliSize: true,
      template: "treemap",
    }),
  ],
  resolve: {
    alias: {
      "@": path.resolve(import.meta.dirname, "./src"),
    },
  },
  build: {
    lib: {
      entry: {
        index: "src/index.ts",
        ...Object.fromEntries(components.map(name => [name, `src/${name}/index.ts`])),
      },
    },
    // 产物写入不应触发 watch 的下一轮构建。
    watch: process.argv.includes("--watch") ? {
      exclude: ["**/dist/**"],
    } : null,
    // 路由与 React 依赖由宿主提供，保证组件共享同一份 Router 上下文
    rolldownOptions: {
      external: ["react", "react/jsx-runtime", "react-dom", "react-router-dom"],
      output: [
        {
          format: "es",
          entryFileNames: (info): string => {
            return info.name === "index" ? "index.js" : `${info.name}/index.js`;
          },
          assetFileNames,
          chunkFileNames: "chunks/[name]-[hash].js",
          exports: "named",
        },
        {
          format: "cjs",
          entryFileNames: (info): string => {
            return info.name === "index" ? "index.cjs" : `${info.name}/index.cjs`;
          },
          assetFileNames,
          chunkFileNames: "chunks/[name]-[hash].cjs",
          exports: "named",
        },
      ],
    },
    sourcemap: true,
    emptyOutDir: true,
    cssCodeSplit: true,
  },
});
