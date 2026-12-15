---
name: hh-git-commit-message
description: 按仓库规范检查暂存区内容并生成中文 Git 提交信息；用户要求提交暂存文件、生成提交信息或调用此 Skill 时使用。
user-invocable: true
alwaysApply: true
scene: git_message
author: 立树
version: 2.4.0
updated: 2026-12-15
---

# Git 提交信息的规则

- 提交信息使用中文；type 和 scope 使用下文定义的英文标识。
- 生成提交信息前，先检查本次改动的文件和主要目的，再按下面的分类规则选择一个 type。


## Git 提交信息的格式

```
<type>(<scope>): <subject>

<body>
```

规则：
- 除版本发布提交外，subject 必须包含中文。中文与英文、中文与数字之间加一个空格。
  - 例如 “修复 API 接口”。
  - 例如 “升级到 v2 版本”。
- body 必须填写，使用中文；路径、命令和代码标识符可保留原文。subject 与 body 之间空一行。
- 如果涉及多个文件或多项改动，body 使用编号列表，按逻辑变更归纳相关文件；每个列表项各占一行，列表项之间不得有空行；只有单项改动时，用一句话概括。
- 一次提交只包含一个完整目的；提交前检查暂存区的文件和内容。
- 一个 commit 涉及多个类别时，应当立即停止生成提交信息，提示用户确认主要目的。

示例：

```text
cicd(github-actions): 添加 GitHub Actions 工作流

1. 新增工作流配置文件，定义推送时的触发条件。
2. 添加构建任务并执行项目检查。
```

## type 分类规则

- `feat`：新增面向用户或项目使用者的能力。
- `fix`：修复现有功能的问题。
- `refactor`：重构实现，不改变外部行为。
- `test`：新增或调整测试。
- `build` 场景1：
  - 分类说明：依赖变更、构建配置变更、项目版本配置变更等。
  - 文件示例：
    - `package.json`
    - `pnpm-lock.yaml`
    - `pnpm-workspace.yaml`
  - subject：依赖变更等具体内容
- `build` 场景2：
  - 分类说明：仅实际发布版本时触发。
  - subject：格式为 `vX.Y.Z`，版本号使用本次发布的版本号。
- `docs`
  - 分类说明：文档内容
  - 文件示例：`docs/**`
  - scope 作用域：使用改动文件直接所在的文件夹名称。
    - 例如：`docs/ci/workflow.md` 的 scope 为 `ci`。
- `cicd`
  - 分类说明：CI/CD 流程和自动化配置。
  - 文件示例：`.github/workflows/**`。
  - scope 作用域：使用 CI/CD 平台或工作流名称，例如 `github-actions`。
- `chore`
  - 分类说明：不属于以上类型的仓库维护、工具或元数据配置
  - 文件示例：例如 `.vitepress/**`、`.gitignore`。
  - scope 作用域：使用所有相关改动共有的顶层目录名。
- 未被路径示例覆盖时，优先按改动目的选择 `feat`、`fix`、`refactor` 或 `test`；纯维护性改动使用 `chore`。

## scope 作用域规则

- `root`: 根目录文件
- `ai`：AI 相关文件
  - `.agents/**`
  - `.claude/**`
  - `.trae/**`
  - `.ai/**`
  - `CLUSER.md`
  - `AGENTS.md`
- `kit-assets`：kit-assets 私有包相关文件
  - `packages/kit-assets/**`
- `kit-core`：kit-core 私有包相关文件
  - `packages/kit-core/**`
- `kit-icons`：kit-icons 私有包相关文件
  - `packages/kit-icons/**`
- `kit-shared`：kit-shared 私有包相关文件
  - `packages/kit-shared/**`
- `kit-styles`：kit-styles 私有包相关文件
  - `packages/kit-styles/**`
- `kit-tokens`：kit-tokens 私有包相关文件
  - `packages/kit-tokens/**`

## 真实提交前检查

- 如果执行真实 `git commit`，提交前必须检查最终提交信息：需要换行的地方必须使用实际换行，不能残留作为换行占位的字面量 `\n`。
- 编号列表必须逐行连续，列表项之间不得插入空行；执行提交前检查正文中相邻编号之间是否有空行，并删除多余空行。
