---
description: 接手陌生历史 Java/Go/IoT 项目的并行探索与知识库建设工作流
---

# Workflow: 接手历史项目 (`legacy-onboarding`)

1. **项目骨架探测**：主会话读取构建文件与顶层目录树，识别语言、模块与中间件。
2. **并行三切片只读考古**：同时派发最多 3 个 `codebase-analyst` 按 `legacy-project-onboarding` 技能分别梳理：
   - 切片 A：API 接口与核心业务服务
   - 切片 B：数据表、索引、缓存 Key、MQ 与定时任务
   - 切片 C：设备协议/外部依赖、测试覆盖现状与技术债
3. **统一知识库落盘**：主会话整合证据写入 `docs/ai-kb/`（`INDEX.md`、`architecture.md`、`database.md`、`protocols.md`、`tech-debt.md`）。
4. **体检汇报**：向人类输出项目健康度评估、最危险的 3 个历史坑与优先补测建议。
