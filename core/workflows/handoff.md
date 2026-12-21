---
description: 跨 AI 工具（Codex 与 Antigravity）及跨会话无缝交接工作流
---

# Workflow: 跨工具无缝交接 (`handoff`)

1. **交出方执行**：按 `cross-tool-handoff` 技能采集当前 Git 分支、工作区变更、已完成与未完成清单、已冻结方案、测试结果与禁止修改范围，落盘至 `docs/ai-kb/handoff/LATEST.md`。
2. **接手方执行**：在新工具会话中输入“读取 `docs/ai-kb/handoff/LATEST.md` 接手继续”，主会话核对 `git status` 并复述下一步计划后直接续接。
