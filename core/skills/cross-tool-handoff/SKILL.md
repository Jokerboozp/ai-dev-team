---
name: cross-tool-handoff
description: 在 OpenAI Codex、Google Antigravity 或不同会话间切换时，自动整理并落盘标准化交接单 docs/ai-kb/handoff/LATEST.md。
---

# Skill: 跨 AI 工具与跨会话无缝交接 (`cross-tool-handoff`)

## 适用时机
当用户准备切换 AI 工具（如上午 Codex -> 下午 Antigravity）、结束当天工作、或开启新会话接续未完成任务时激活本技能。

## 交出方（当前工具）步骤
1. 检查当前 Git 状态：`git branch --show-current`、`git status --short`、`git diff --stat`。
2. 如已安装同步脚本，可运行 `node <ai-team-dir>/scripts/ai-team.mjs handoff <project-dir>` 自动采集 Git 快照；或在主会话中按模板更新 `docs/ai-kb/handoff/LATEST.md`。
3. 必须清晰写明以下 12 项（缺失项明确写“无”）：
   - 原始需求与业务目标
   - 当前任务目标与阶段状态
   - 已完成工作（带文件清单）
   - 未完成工作（按优先级排序）
   - 已冻结的技术方案与关键决策（含 ADR 链接）
   - 修改过的文件清单
   - 当前 Git 分支与基准 Commit
   - 当前工作区未提交状态
   - 已执行的测试及真实结果（区分已跑与未跑）
   - 已知问题与风险点
   - 明确下一步第一动作
   - **禁止修改的范围与约束**（防止下一个工具误改已稳定代码）

## 接手方（新工具）步骤
1. 用户只需输入：“读取 `docs/ai-kb/handoff/LATEST.md` 接手继续当前任务。”
2. 新工具的 `tech-lead` 首先读取 `LATEST.md` 和 `docs/ai-kb/INDEX.md`，并用 `git status` 核对当前工作区是否与交接单一致。
3. 复述当前进度与下一步计划（3–5 行），确认无误后直接接续执行，无需人工复制任何历史聊天记录。
