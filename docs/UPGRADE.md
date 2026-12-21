# 配置升级、同步与安全卸载指南

## 1. 修改角色或规则后的同步流程
当你在 `ai-dev-team/core/` 中优化了某个 Agent 提示词、新增了 Skill 或调整了安全规则后：

```powershell
# 1. 先跑自动化测试确保核心配置无语法错误
node scripts/test-ai-team.mjs

# 2. 更新全局配置
.\ai-team.ps1 install --include-optional

# 3. 同步到各个正在开发的项目
.\ai-team.ps1 sync D:\work\project-a --include-optional
.\ai-team.ps1 validate D:\work\project-a
```

## 2. 同步时的保护机制
- **旧文件自动备份**：覆盖任何托管文件前，自动备份到 `<project>/.ai-team-backups/<时间戳>/`。
- **保留项目自定义约束**：`AGENTS.md` 中位于 `<!-- PROJECT_CUSTOM_START -->` 与 `<!-- PROJECT_CUSTOM_END -->` 之间的内容会被完整保留。
- **绝不覆盖知识库**：`docs/ai-kb/` 下任何已存在的文件都不会被 `sync` 覆盖，确保项目长期沉淀安全。

## 3. 安全卸载
如果某项目不再需要本套配置，可执行：
```powershell
.\ai-team.ps1 uninstall D:\work\project-a
```
卸载脚本严格按照 `.ai-team-manifest.json` 精准移除托管文件，**绝不删除你的业务源码与 `docs/ai-kb/` 知识库**。
