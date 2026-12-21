---
description: 从需求分析、方案冻结、受控开发到独立代码审查的标准新功能研发工作流
---

# Workflow: 新功能标准研发流程 (`feature-delivery`)

1. **接单与现状定位**：
   - 读取 `docs/ai-kb/INDEX.md` 与 `docs/ai-kb/handoff/LATEST.md`。
   - 派发 `codebase-analyst`（只读）梳理关联模块、数据表、缓存 Key、事件主题与既有规范。
2. **技术方案设计与人类拍板**：
   - 派发 `architect-designer`（只读）结合调研报告输出技术方案（状态机、DDL 草案、接口契约、并发/幂等/防重策略、修改文件清单）。
   - 向人类技术负责人汇报方案与决策点，**等待人类确认后再进入编码**。
3. **受控实现与单测**：
   - 派发 `backend-engineer` 按冻结方案实施代码修改，补充正常路径与异常边界单元测试，并真实运行构建与定向测试。
4. **独立代码审查与验收**：
   - 派发 `qa-reviewer`（只读）按 `strict-code-review` 技能审查 `git diff` 并核验测试结果。
   - 若存在 P0/P1 问题，退回 `backend-engineer` 修复并复审（最多 2 轮，超过升级人类）。
5. **知识沉淀与交付汇报**：
   - 主会话统一更新 `docs/ai-kb/` 相关文档与 `docs/ai-kb/handoff/LATEST.md`。
   - 向人类汇报改动清单、测试证据、审查结论；若用户需要，激活 `tech-growth-coach` 提炼 1–3 个实战知识点。
