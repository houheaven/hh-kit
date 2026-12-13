---
name: "hh-npm-release"
description: "Use when 用户要求为 hh-kit 的公开 npm 包准备新版本、更新 CHANGELOG、创建发布提交或本地版本 tag。"
argument-hint: "[kit-vue|kit-vue2|kit-react] [patch|minor|major|目标版本] [发布说明]"
user-invocable: true
disable-model-invocation: true
author: 立树
version: 1.1.0
created: 2026-12-05
updated: 2026-12-14
---

# hh-kit npm 版本发布

## 核心原则

调用本 Skill 即表示完整执行一次本地发布准备：自动分析受影响的公开包，提交 `packages/` 内与发布相关的已有源码改动，确定版本，更新发布文件，完成验证，并为每个目标包分别创建发布提交和本地 tag。除非遇到本 Skill 明确规定的停止条件，否则不要再要求用户逐项授权提交或打 tag。

本 Skill 到本地 tag 为止。永不推送 commit 或 tag，永不运行 `npm publish` 或根目录 release scripts，也不跟踪 GitHub Actions。使用者需要在 Skill 完成后自行推送 tag，才能触发真实 npm 发布。

## 发布对象

| npm 包 | 目录 | tag 格式 |
| --- | --- | --- |
| `@houheaven/kit-vue` | `packages/kit-vue/` | `kit-vue.v<version>` |
| `@houheaven/kit-vue2` | `packages/kit-vue2/` | `kit-vue2.v<version>` |
| `@houheaven/kit-react` | `packages/kit-react/` | `kit-react.v<version>` |

其他 `packages/*` 是内部包，不单独发布。内部包发生变化时，必须从当前仓库的依赖、import、构建配置和实际产物动态判断它影响哪些公开包；不要维护或依赖固定目录名单。公开包自身发生用户可感知或产物变化时，直接将其纳入发布范围。

## 默认调用

```text
$hh-npm-release
```

所有参数均可省略。无参数时自动发布全部受影响的公开包，并根据实际公开行为判断每个包的 SemVer 级别。用户给出的包、版本级别、目标版本或发布说明是约束，不是启动后续阶段所需的额外授权。

## 强制边界与停止条件

- 只自动提交 `packages/` 内与本次发布相关的已有改动，不为了发布自行修改业务源码。
- `packages/` 外存在任何已暂存、未暂存或未跟踪改动时，在修改文件、提交或打 tag 前立即停止并列出阻塞文件。不得忽略、暂存、修改或提交这些范围外改动。
- 不使用 `git add .`、`git add -A`、通配符暂存或其他会扩大范围的命令；每次只暂存经过核对的精确文件。
- 不自动取消用户已有的暂存内容，不覆盖、删除或移动已有 tag，不使用 `--force`。
- 不推送 commit 或 tag，不运行 `npm publish`，不运行会直接发布的脚本。即使用户要求“完整发布”或“推送”，也只完成本地发布准备并提供需要手动推送的精确 tag。
- 版本、发布范围、暂存边界、网络重复检查或验证结果无法可靠确定时停止并报告；时间压力和“不要再问”不能成为猜测或绕过检查的理由。
- 任一阶段失败后不回滚、不删除或移动已经完成的源码提交、发布提交或 tag；停止并报告完整的部分完成状态。

## Step 1：检查基线并确定发布范围

1. 检查 `git status --short`、`git diff --cached --name-status`、工作区 diff、近期提交和现有 tag。先执行 `packages/` 外改动的停止规则。
2. 读取三个公开包及相关内部包的 `package.json`、源码 import、exports、构建配置和实际依赖关系，同时读取 `.github/workflows/npm-publish.yml`，以当前仓库为准确认包名和 tag 规则。
3. 对每个公开包查看自其最近有效 tag 以来的已提交 diff，并结合当前 `packages/` 内未提交改动，识别真实的用户可见变化和产物变化。
4. 无参数时将全部受影响公开包纳入范围。用户明确指定范围时遵从该约束；若实际分析表明范围遗漏受影响的公开包，停止且不创建任何新 tag。
5. 记录每个目标包的 npm 已发布版本、最近有效 tag 版本、`HEAD` 中版本、工作区版本和计划版本。工作区已提前改到计划版本时只复核，不再次递增。

不要仅根据目录名、提交标题或文件名判断影响范围和 CHANGELOG。内部包只有在变化能够进入公开包产物或改变其行为时，才触发对应公开包发布。

## Step 2：提交相关源码

发布文件更新前，自动提交 `packages/` 内与本次发布相关的已有源码、配置和文档改动。

1. 按“一个完整改动目的”分组，允许同一目的跨多个 `packages/<目录>/`；不要机械地按目录拆分，也不要把不同目的合并。
2. **REQUIRED SUB-SKILL:** 每个源码提交都使用 `hh-git-commit-message` 生成并执行提交。
3. 保留用户已有的暂存边界：
   - 已暂存内容与本次发布相关且只表达一个目的时，先按现有暂存内容提交，不额外混入未暂存文件。
   - 同一文件同时有 staged 和 unstaged 改动时，先提交 staged 内容，再将剩余 unstaged 内容作为后续改动重新分析。
   - 暂存区混有范围外文件、无关改动或多个无法安全区分的目的时停止；不得自动取消暂存或重组用户的索引。
4. 对未暂存内容，每次只暂存当前目的的精确文件。提交前检查完整 staged diff 和文件清单；提交后检查 `git show --check --stat HEAD`、`git show --format= --name-status HEAD` 及剩余状态。
5. `package.json` 或 README 中已有的依赖、脚本、配置、API 文档等非发布改动，先放入对应源码提交；版本号、CHANGELOG 和本次发布所需的 README 更新留到发布提交。
6. 与本次发布无关但位于 `packages/` 内的改动保持不动；若它与目标发布文件重叠或使验证无法隔离，则停止。

所有待发布源码提交完成后，重新确认没有遗漏相关的 `packages/` 改动，再进入版本文件更新。

## Step 3：确定版本并更新发布文件

对每个目标包独立处理，不假设多个包版本相同：

1. 用户给出目标版本或升级级别时按其要求执行，但计划版本必须高于 npm 已发布版本，且未被本地 tag、远端 tag 或 npm 使用。
2. 未指定时根据实际公开行为自动判断 SemVer：
   - 不兼容的公开行为变化使用 major；
   - 向后兼容的新公开能力使用 minor；
   - 向后兼容的修复使用 patch。
3. 无法可靠判断兼容性时暂停询问，不默认猜成 patch。
4. 在修改任何发布文件前，分别确认计划版本未被使用：
   - 本地 tag：`git tag --list '<package>.v<version>'`；
   - 远端 tag：`git ls-remote --tags origin 'refs/tags/<package>.v<version>'`；
   - npm 版本：`npm view @houheaven/<package>@<version> version`。

   必须区分“版本不存在”和网络、认证、registry 错误。任何检查不能可靠完成时，在编辑版本、CHANGELOG 或 README 前停止；不得把非零退出一律解释为版本可用。
5. 将目标包 `package.json` 的 `version` 改为计划版本。
6. 在目标包 `CHANGELOG.md` 包标题后追加最新版本段，沿用现有格式，不加 `v` 前缀和日期：

   ```markdown
   ## X.Y.Z

   ### Patch Changes

   - <可从 diff 验证的用户可感知变化>
   ```

   根据版本级别使用 `Major Changes`、`Minor Changes` 或 `Patch Changes`。写清新增、修复、移除或迁移内容，不使用“优化功能”之类无法核对的描述。
7. 安装方式、导出入口、组件 API、peer dependencies、使用示例或迁移方式发生变化时，同步更新目标包 README；是否更新取决于公开文档是否会失真，不取决于版本级别。
8. 不修改根目录版本。历史 CHANGELOG 条目落后于既有版本或 tag 时，不补写或重排历史；只保证本次新增的首条版本与计划版本一致。

## Step 4：验证目标包

对每个目标包执行并核对：

1. `package.json` 是有效 JSON，`name`、`version` 与计划一致。
2. CHANGELOG 第一条版本、级别和说明与包版本及实际 diff 一致。
3. README 中涉及的公开用法与 exports、peer dependencies 和源码导出一致。
4. `pnpm turbo run build --filter=./packages/<package>` 成功。
5. `pnpm turbo run typecheck --filter=./packages/<package>` 成功。
6. 目标包存在 lint 脚本时运行对应 lint；不存在时如实记录，不虚构命令。
7. 在目标包目录运行 `npm pack --dry-run`，核对包名、版本和将发布的文件，不保留 tarball。
8. 运行目标路径 diff 检查和 `git diff --check`，确认构建及 pack 未产生意外文件。
9. 再次完成本地 tag、远端 tag 和 npm 版本重复检查。

任一验证失败都停止，不提交发布文件、不创建该包 tag，也不通过缩减检查来赶进度。

## Step 5：逐包创建发布提交和本地 tag

一次只处理一个公开包：

1. 只暂存该包本次实际变化的 `package.json`、`CHANGELOG.md`，以及确有公开文档变化时的 README。不得把源码、其他包或其他文件带入发布提交。
2. 检查 `git diff --cached --name-status`、完整 staged diff 和 `git diff --cached --check`；索引必须精确等于本次发布文件集合，否则停止。
3. 创建发布提交：

   ```text
   build: vX.Y.Z

   1. 更新 @houheaven/<package> 的版本号。
   2. 在 CHANGELOG.md 中记录本次发布内容。
   3. 同步更新公开用法文档。（仅 README 实际变化时保留）
   ```

   发布提交遵守 `hh-git-commit-message` 的现行格式，`build` 省略 scope。
4. 运行 `git show --check --stat HEAD` 和 `git show --format= --name-status HEAD`，确认提交只包含当前包的发布文件。
5. 创建附注 tag：`git tag -a <package>.vX.Y.Z -m '<package>.vX.Y.Z'`。
6. 验证 `git rev-parse '<tag>^{commit}'` 等于当前发布提交，并用 `git show --stat <tag>` 核对内容。

多个包必须分别提交、分别打 tag。前一个包已经完成而后一个失败时，保留已创建内容并停止。

## Step 6：最终回执

汇报：

- 自动识别的发布范围和判断依据；
- 每个源码提交的 hash、目的和文件范围；
- 每个包的旧版本、新版本、发布提交 hash 和本地 tag；
- build、typecheck、lint（如有）、`npm pack --dry-run` 和版本重复检查结果；
- 工作区剩余改动和未纳入发布的文件；
- 需要使用者手动推送的精确 tag 名称。

最终回执必须明确写：**已准备发布，尚未推送/发布。** 不得声称版本已经发布到 npm。
