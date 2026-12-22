# @houheaven/kit-react

## 0.0.13

### Patch Changes

- 为 `Layout.RouterHeader` 补充布局页头类名，使其应用页头层级规则。

## 0.0.12

### Patch Changes

- 移除内容区重复的 CSS padding 规则和不再使用的变量定义，保留 `Layout.Content` 的 `padding` 属性控制。
- 为 `Layout.Header` 容器设置 `z-index: 100`。

## 0.0.11

### Patch Changes

- 停止在 `Layout` 容器和 `Layout.Content` 上应用通用样式重置，避免清除其内部内容的默认间距。

## 0.0.10

### Patch Changes

- `Layout.Content`、`Layout.Footer` 和 `Layout.RouterHeader` 新增可选的 `className` 属性，可为对应容器添加自定义类名。

## 0.0.9

### Patch Changes

- `Layout.RouterHeader` 现在必须传入 `title` 属性，作为指向首页的标题文字；升级时需为现有调用补充该属性。
- 移除路由页头中的“更多插件”链接。

## 0.0.8

### Patch Changes

- 移除页面布局中残留的红色和绿色调试边框。
- 更新站点页脚对 kit-assets 新数据模块的引用，并适配 Vite 8 的 Rolldown 构建配置。
- 调整路由标题读取逻辑，仅使用字符串类型的标题值。
- 移除图片弹窗图片的 `alt` 属性。

## 0.0.5

### Patch Changes

- 完善 React 页面布局与图片弹窗能力。

  - `Layout` 新增内容区、页头、页脚等组合能力。
  - 新增路由页头与站点页脚，便于搭建完整页面框架。
  - 导出 `ImageDialog` 图片弹窗组件，方便展示图片内容。

## 0.0.2

### Patch Changes

- 完善包元信息与开源许可。
  
  - 新增 `repository`、`homepage`、`bugs` 字段，指向 GitHub 仓库。
  - 随包发布 MIT `LICENSE`，满足开源合规。

## 0.0.1

### Patch Changes

- 首次发布 `@houheaven/kit-react`。
  
  - 新增 `hh-footer` 组件：可定制分组导航与版权文字的页脚组件。
  - 新增 `hh-image-dialog` 组件：轻量图片弹窗，适用于二维码等图片展示场景。
  - 支持子路径导出，可按需引用单个组件。
  - 消费方引入组件时无需手动导入样式文件。
  - 同时输出 ESM 与 CJS 双格式产物，并附带完整 TypeScript 类型声明。
