---
name: "hh-npm-release"
description: "为 kit-vue、kit-vue2 或 kit-react 等发行包准备 npm 新版本、更新 CHANGELOG、创建发布提交或版本 tag。"
argument-hint: "[kit-vue|kit-vue2|kit-react] [patch|minor|major|目标版本] [发布说明]"
user-invocable: true
disable-model-invocation: true
author: 立树
version: 1.0.0
created: 2026-12-05
updated: 2026-12-05
---

# hh-kit npm 版本发布

## 核心原则

为本仓库的公开包准备可核对、可回退的版本提交和本地 tag。每个包独立定版、独立提交、独立打 tag；推送 tag 会触发 GitHub Actions 真正发布到 npm，因此默认只创建本地提交和 tag，不推送、不执行本地发布命令。

## 发布对象

| npm 包 | 目录 | tag 格式 |
| --- | --- | --- |
| `@houheaven/kit-vue` | `packages/kit-vue/` | `kit-vue.v<version>` |
| `@houheaven/kit-vue2` | `packages/kit-vue2/` | `kit-vue2.v<version>` |
| `@houheaven/kit-react` | `packages/kit-react/` | `kit-react.v<version>` |

其他 `packages/*` 和 `configs/*` 当前均为内部包，不单独发布。它们的改动若进入公开包构建产物，应发布受影响的公开包：

- `kit-assets`、`kit-core`、`kit-icons`、`kit-shared`、`kit-styles` 的改动可能影响 `kit-vue` 和 `kit-react`；根据实际 import、构建配置和 diff 判断，不要只看目录名。
- `kit-core` 依赖 `kit-shared`，因此 `kit-shared` 的行为变化也可能经 `kit-core` 传递。
- `kit-vue2` 当前不依赖这些 workspace 内部包；除非实际代码或依赖关系已改变，不要因为共享包改动自动发布它。
- 用户明确指定发布范围时遵从用户要求；若该范围明显遗漏受影响的公开包，先说明风险并暂停创建 tag。

## 强制边界

- 只处理版本发布所需的公开包文件、相关源码提交和本地 tag，不自行修改业务源码。
- 不使用 `git add .` 或 `git add -A`；每次只暂存明确列出的文件。
- 不覆盖、删除或移动已有 tag，不使用 `--force`。
- 不默认运行 `pnpm release*`、`changeset publish` 或 `npm publish`。这些命令会直接发布到 npm，与本 Skill 的本地准备流程不同。
- 不默认推送 commit 或 tag。只有用户明确要求推送时才执行；推送 `kit-*.v*` tag 会触发 `.github/workflows/npm-publish.yml` 并真实发布到 npm，执行前必须向用户说明这一后果。
- 保留工作区中的无关改动，不修改、不暂存、不回退。若无关改动与目标发布文件重叠，或导致无法可靠验证本次发布，则停止并报告。
- 任何提交前都必须检查索引。若暂存区包含不属于当前提交的文件，停止并报告；不要替用户取消暂存，也不要让普通 `git commit` 带入这些文件。
- 源码提交使用 `hh-git-commit-message` Skill。发布提交遵守该 Skill 的现行格式。

## 执行阶段与授权

只执行用户请求覆盖的阶段，不因 Skill 被触发就自动走完整流程：

1. 用户只要求更新版本、CHANGELOG 或 README：只编辑并验证文件，不提交、不打 tag。
2. 用户要求创建发布提交：可编辑、验证并提交发布文件，但不打 tag。
3. 用户要求打 tag、完成本地发布准备或完整执行本 Skill：可创建发布提交和本地 tag，但不推送。
4. 用户明确要求推送普通 commit：只推送指定分支，不推送 tag。
5. 用户明确要求推送发布 tag 或发布到 npm：执行“推送与发布”阶段；这是触发真实 npm 发布的外部操作。

提交已有源码改动也需要用户请求包含“提交源码”或“完成发布流程”；仅更新 CHANGELOG 时不得自动提交源码。若授权范围不清楚，在首次 commit 或 tag 前停下确认。

## Step 1：检查发布基线

1. 检查 `git status --short`、暂存区、工作区、近期提交和现有 tag，识别用户已有改动，不要覆盖。
2. 单独检查 `git diff --cached --name-status`。后续每次 commit 前，暂存区必须只包含该次提交的精确文件；存在用户预先暂存的无关文件时停止，不得自动取消暂存。
3. 读取目标包的 `package.json`、`CHANGELOG.md`、`README.md`、相关源码 diff，以及 `.github/workflows/npm-publish.yml`。以仓库当前配置为准，不沿用记忆中的包名或 tag 规则。
4. 分别记录 npm 已发布版本、最新有效 tag 版本、`HEAD` 中的包版本、工作区中的包版本和用户计划版本。工作区已提前改到计划版本时，复核现有准备，不要再次递增。
5. 确认计划版本高于 npm 已发布版本，且没有被 tag 或 npm 使用：
   - 本地 tag：`git tag --list '<package>.v<version>'`；
   - 远端 tag：`git ls-remote --tags origin 'refs/tags/<package>.v<version>'`；
   - npm 版本：`npm view @houheaven/<package>@<version> version`。
6. 区分“目标版本不存在”和网络、认证、registry 错误；不能把任意 `npm view` 非零退出都解释为版本可用。若网络检查不可用，记录未完成的检查并停止创建 tag，除非用户明确接受该风险。
7. 查看自上一个对应包 tag 以来的已提交 diff，并结合未提交源码改动，确定真实的用户可见变化。不要仅根据提交标题或文件名编写 CHANGELOG。

若待发布源码尚未提交，先按改动目的和包边界拆分暂存，并调用 `hh-git-commit-message` 逐个提交。每次提交后检查 `git show --stat --oneline HEAD` 和剩余工作区；版本文件留到发布提交中。

## Step 2：确定版本和发布范围

- 用户给出目标版本或升级级别时按其要求执行，但仍验证版本必须高于当前版本且未被使用。
- 未指定时，根据实际公开行为按 SemVer 判断；只有纯修复且无不兼容变化时才默认 patch。无法判断兼容性时先询问，不要猜测。
- 每个公开包独立读取、独立递增版本，不假设多个包版本一致。
- 内部实现改动只有在影响公开包产物或行为时，才触发对应公开包的新版本。

## Step 3：更新发布文件

对每个目标包分别更新：

1. 将 `package.json` 的 `version` 改为目标版本。
2. 在 `CHANGELOG.md` 包标题后追加最新版本段，沿用 Changesets 风格，不加 `v` 前缀和日期：

   ```markdown
   ## X.Y.Z

   ### Patch Changes

   - <准确说明用户可感知的变化>
   ```

   根据版本级别使用 `Major Changes`、`Minor Changes` 或 `Patch Changes`。说明必须能从 diff 验证；写清新增、修复、移除或迁移内容，避免“优化功能”之类的空泛描述。
3. 当安装方式、导出入口、组件 API、peer dependencies、使用示例或迁移方式发生变化时，同步更新该包 `README.md`。是否更新 README 取决于用户文档是否失真，不取决于版本级别。
4. 不修改根目录版本；根 `package.json` 的 `@houheaven/kit-monorepo` 是私有 workspace，不是发布版本来源。

本 Skill 直接维护目标包版本和 CHANGELOG。检查待处理 Changeset 时只匹配 `.changeset/*.md` 且明确排除固定存在的 `.changeset/README.md`。不要在没有待处理 Changeset 时运行 `pnpm version-packages`。

若存在真正的待处理 Changeset，先说明它可能批量修改或删除文件，再由用户选择二选一：

- 使用 Changesets 流程消费记录，并采用它生成的版本和 CHANGELOG；
- 使用本 Skill 的逐包流程，并先决定如何移除或改写对应 Changeset，避免未来再次升级同一变更。

不得把两套版本结果混用，也不得在手工发布完成后遗留会重复 bump 同一变更的 Changeset。

## Step 4：验证目标包

对每个目标包执行并核对：

1. `package.json` 是有效 JSON，`name`、`version` 与计划一致。
2. `CHANGELOG.md` 第一条版本与包版本一致，级别和说明与 diff 一致。
3. README 涉及的公开用法仍与 `exports`、peer dependencies 和源码导出一致。
4. `pnpm turbo run build --filter=./packages/<package>` 成功。
5. `pnpm turbo run typecheck --filter=./packages/<package>` 成功；若目标包存在 `lint` 脚本，再运行对应包的 lint。没有测试脚本时如实记录，不虚构测试命令。
6. 在目标包目录运行 `npm pack --dry-run`，核对包名、版本和将要发布的文件，不保留 tarball。
7. 对目标路径运行工作区 diff 检查；暂存后再运行 `git diff --cached --check`、检查完整暂存 diff 和文件清单。不要让无关工作区改动污染验证结论。
8. 构建和 pack 后再次检查 `git status --short`，确认没有意外生成文件被纳入发布。
9. 再次确认本地 tag、远端 tag 和 npm 上均不存在该版本。

任何验证失败都停止提交或打 tag；先报告失败，不要绕过检查。

## Step 5：逐包提交并创建本地 tag

一次只处理一个公开包：

1. 只暂存该包实际变更的发布文件：`package.json`、`CHANGELOG.md`，以及确有文档变化时的 `README.md`。不得把源码或其他包带入发布提交。
2. 检查 `git diff --cached --name-status` 和完整暂存 diff；索引必须精确等于本次发布文件集合，否则停止。不要自动取消用户原有的暂存内容。
3. 创建提交：

   ```text
   build: vX.Y.Z

   1. 更新 @houheaven/<package> 的版本号。
   2. 在 CHANGELOG.md 中记录本次发布内容。
   3. 同步更新公开用法文档。（仅 README 实际变化时保留）
   ```

   当前 `hh-git-commit-message` 要求发布提交省略 scope，因此使用 `build: vX.Y.Z`；不要沿用较早历史中的 `build(<package>): vX.Y.Z`。
4. 提交后运行 `git show --check --stat HEAD` 和 `git show --format= --name-status HEAD`，再次确认内容只属于当前包。
5. 沿用仓库现有约定创建附注 tag：`git tag -a <package>.vX.Y.Z -m '<package>.vX.Y.Z'`。
6. 验证 `git rev-parse '<tag>^{commit}'` 等于当前发布提交，并用 `git show --stat <tag>` 确认该提交只包含当前包的发布文件。

多个包必须分别提交、分别打 tag。如果前一个包已完成而后一个失败，不删除或移动已经创建的提交/tag；停止并报告部分完成状态。

## Step 6：推送与真实发布（仅用户明确要求时）

推送 tag 前必须：

1. 确认当前分支是项目预期发布分支 `main`，检查本地与 `origin/main` 的 ahead/behind 状态。
2. 先单独推送发布 commit，刷新远端状态，并确认 `git merge-base --is-ancestor '<tag>^{commit}' origin/main` 成功。
3. 再次说明推送该 tag 会触发真实 npm 发布，并单独推送精确 tag。不得使用 `git push --follow-tags`、通配符或一次推送多个未经逐一确认的 tag。
4. 推送后持续检查对应的 GitHub Actions 工作流。失败时不得覆盖、移动或删除远端 tag；先检查 npm 是否已出现目标版本，再调查或安全重跑工作流，避免重复发布。
5. 只有工作流发布步骤成功且 `npm view @houheaven/<package>@<version> version` 返回目标版本，才能确认发布完成。

## Step 7：最终回执

向用户汇报：

- 每个包的旧版本、新版本、发布提交 hash 和本地 tag；
- 构建、`npm pack --dry-run`、tag/npm 重复检查的结果；
- 工作区剩余改动，以及哪些无关改动未纳入发布提交；
- commit 和 tag 是否仅存在本地。

只有观察到 tag 已推送且 GitHub Actions 发布任务成功后，才能声称版本已发布到 npm；仅创建本地 tag 时应明确写“已准备发布，尚未推送/发布”。
