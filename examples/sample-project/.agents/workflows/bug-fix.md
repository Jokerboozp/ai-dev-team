---
description: 复杂偶发 Bug 的假设驱动根因排查、回归测试、最小修复与复盘工作流
---

# Workflow: Bug 根因排查与最小修复 (`bug-fix`)

1. **事实收集与只读取证**：
   - 读取 `docs/ai-kb/INDEX.md` 及 `docs/ai-kb/incidents/` 历史记录。
   - 派发 `debug-investigator`（只读）按 `bug-root-cause-analysis` 技能构建 2–4 个假设并交叉验证代码与日志，锁定真实根因。
2. **根因确认**：
   - 若涉及业务口径或数据兼容变更，先请人类技术负责人确认修复方案。
3. **先测后改（TDD 回归）**：
   - 派发 `backend-engineer` 先编写能稳定复现问题的失败单元测试，再实施最小范围修复使测试通过，并运行关联测试集。
4. **独立审查**：
   - 派发 `qa-reviewer` 检查修复是否彻底解决根因且未引入新竞态、死锁或回归。
5. **故障沉淀**：
   - 主会话将本次根因与防复发规则归档到 `docs/ai-kb/incidents/` 并更新 `docs/ai-kb/handoff/LATEST.md`。
