# @houheaven/kit-react

后天堂 React 18+ 组件套件，提供开箱即用的通用组件，支持按需引入与自动样式加载。

## 特性

- **React 18 + TypeScript**：完整类型定义，JSX 中即得类型提示。
- **统一根入口**：通过具名导出按需引入 `Layout`、`ImageDialog` 和 `Icon`。
- **CSS 自动注入**：无需手动 import 样式文件，构建时自动加载。
- **双格式产物**：同时输出 ESM (`.js`) 与 CJS (`.cjs`)，兼容 Vite / Webpack / Rollup 等主流构建工具。

## 安装

```bash
pnpm add @houheaven/kit-react
# 或
npm install @houheaven/kit-react
# 或
yarn add @houheaven/kit-react
```

`react >= 18`、`react-dom >= 18` 与 `react-router-dom >= 7`，请在项目中自行安装。

## 使用

### 根入口引入

组件通过 `@houheaven/kit-react` 根入口导出。引入组件时无需手动导入 CSS，构建产物已自动注入。

```tsx
import { ImageDialog, Layout } from "@houheaven/kit-react";
import { useState } from "react";

export default function App() {
  const [visible, setVisible] = useState(false);

  return (
    <Layout footerMode="within-viewport">
      <Layout.Header>
        <h1>页面标题</h1>
      </Layout.Header>
      <Layout.Content>
        <button type="button" onClick={() => setVisible(true)}>显示图片</button>
        <ImageDialog
          isOpen={visible}
          onOpenChange={setVisible}
          image="/path/to/qrcode.jpg"
          text="扫码关注"
        />
      </Layout.Content>
      <Layout.Footer>页面页脚</Layout.Footer>
    </Layout>
  );
}
```

`Layout.RouterHeader` 会读取路由信息作为副标题，使用时需要在 React Router 路由上下文中渲染，并传入必填的 `title` 属性设置指向首页的标题文字：

```tsx
<Layout.RouterHeader title="站点名称" />
```

从旧版本升级时，请为已有的 `Layout.RouterHeader` 调用补充 `title` 属性；页头不再显示“更多插件”链接。

## 组件

### Layout

`Layout` 用于组合页面页头、内容区和页脚。`footerMode` 控制内容区最小高度：`below-fold`（默认）让页脚跟随内容，`within-viewport` 将页脚高度计入首屏布局。

`Layout.Content`、`Layout.Footer` 和 `Layout.RouterHeader` 支持可选的 `className` 属性，会将自定义类名添加到各自的容器上。

| 组件 | 用途 |
| --- | --- |
| `Layout.Header` | 自定义页头容器 |
| `Layout.RouterHeader` | 通过必填的 `title` 设置首页标题，并根据路由信息生成副标题 |
| `Layout.Content` | 页面内容区，默认内边距为 `20px` |
| `Layout.Footer` | 自定义页脚容器 |
| `Layout.SiteFooter` | 站点导航与版权页脚 |

`Layout.SiteFooter` 可通过 `groups` 和 `copyright` 提供自定义内容；设置 `useHouheavenData` 后使用内置站点数据。

```tsx
import { Layout } from "@houheaven/kit-react";

export function Page() {
  return (
    <Layout>
      <Layout.Content>页面内容</Layout.Content>
      <Layout.SiteFooter useHouheavenData />
    </Layout>
  );
}
```

### ImageDialog

图片弹窗组件，用于展示二维码等图片。受控使用 `isOpen` + `onOpenChange`，点击遮罩或按 ESC 键关闭。

**Props**

| 名称 | 类型 | 默认值 | 说明 |
| --- | --- | --- | --- |
| isOpen | `boolean` | — | 弹窗显隐状态（必填） |
| onOpenChange | `(next: boolean) => void` | — | 显隐变更回调（必填） |
| image | `string` | — | 图片地址（必填） |
| text | `string` | `""` | 图片下方说明文字 |

**示例**

```tsx
import { ImageDialog } from "@houheaven/kit-react";
import { useState } from "react";

export function Preview() {
  const [visible, setVisible] = useState(false);
  return (
    <>
      <button type="button" onClick={() => setVisible(true)}>显示图片</button>
      <ImageDialog
        isOpen={visible}
        onOpenChange={setVisible}
        image="/path/to/qrcode.jpg"
        text="扫码关注"
      />
    </>
  );
}
```

## 产物结构

构建会为根入口和组件目录生成产物。组件请从 `@houheaven/kit-react` 根入口引入；需要手动导入合并样式时，可使用 `@houheaven/kit-react/style.css`。当前未开放组件子路径导入。

```
dist/
├── index.{js,cjs,d.ts}          # 全量桶入口
├── hh-footer/
│   ├── index.{js,cjs,d.ts}      # 子入口
│   └── style.css                # 独立样式
├── hh-image-dialog/
│   ├── index.{js,cjs,d.ts}
│   └── style.css
└── chunks/                       # 共享 chunk（自动 code-split）
```

## 开发

```bash
pnpm build         # 构建产物
pnpm dev           # 监听模式构建
pnpm typecheck     # 类型检查
pnpm clean         # 清理产物
```

## License

MIT © 立树
