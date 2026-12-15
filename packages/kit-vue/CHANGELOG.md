# @houheaven/kit-vue

## 0.0.6

### Patch Changes

- 升级构建与类型检查依赖，并添加 ESLint 配置和 lint 脚本。

## 0.0.5

### Patch Changes

- 修复页脚数据与动画样式导入问题。
  - 更新页脚组件对站点页脚数据的导入路径。
  - 修正图片弹窗动画样式的导入路径。

## 0.0.2

### Patch Changes

- 完善包元信息与开源许可。
  
  - 新增 `repository`、`homepage`、`bugs` 字段，指向 GitHub 仓库。
  - 随包发布 MIT `LICENSE`，满足开源合规。

## 0.0.1

### Patch Changes

- 首次发布 `@houheaven/kit-vue`。
  
  - 新增 `hh-footer` 组件：可定制分组导航与版权文字的页脚组件。
  - 新增 `hh-image-dialog` 组件：轻量图片弹窗,适用于二维码等图片展示场景。
  - 支持子路径导出,可按需引用单个组件。
  - 消费方引入组件时无需手动导入样式文件。
  - 同时输出 ESM 与 CJS 双格式产物,并附带完整 TypeScript 类型声明。
