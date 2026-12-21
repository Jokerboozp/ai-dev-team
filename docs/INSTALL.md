# 安装与首次启用指南

## 1. 环境准备
- Node.js >= 18（用于运行零依赖同步脚本与安全 Hook）
- Git（用于交接单自动采集分支与 diff 状态）
- Windows PowerShell 或 macOS/Linux 终端

## 2. 全局级安装（所有项目默认可用）
在 `ai-dev-team` 根目录执行：

- **Windows (PowerShell)**：
  ```powershell
  .\ai-team.ps1 install --include-optional
  ```
- **macOS / Linux**：
  ```bash
  chmod +x ./ai-team.sh
  ./ai-team.sh install --include-optional
  ```

安装效果：
- Codex 全局子 Agent：`~/.codex/agents/*.toml`
- Antigravity 全局子 Agent：`~/.gemini/config/agents/*.md`
- 全局共享 Skills：`~/.gemini/config/skills/` 与 `~/.agents/skills/`
- 若目标位置已有旧文件，自动备份到 `~/.ai-team-backups/<时间戳>/`。

## 3. 项目级初始化

### 场景 A：新项目（建议把 AI 配置纳入 Git 管理）
```powershell
.\ai-team.ps1 init D:\work\new-drone-platform --include-optional
```

### 场景 B：已有公司项目（无侵入，不污染公司 Git 仓库）
```powershell
.\ai-team.ps1 init D:\work\legacy-coal-system --no-git-track --include-optional
```
`--no-git-track` 会将生成的 `AGENTS.md`、`GEMINI.md`、`.codex/`、`.agents/`、`docs/ai-kb/` 自动写入 `.git/info/exclude`。

## 4. 各客户端首次启用注意事项

### OpenAI Codex
1. 首次在目标项目打开 Codex 时，确保该仓库已标记为 **trusted**（受信任仓库才会加载 `.codex/config.toml` 与 `.codex/agents/`）。
2. 在 Codex 会话中运行 `/hooks` 审查并信任 `.codex/hooks.json` 中的 `safety-guard.mjs`。
3. 在 Codex 会话中运行 `/agent` 即可查看已加载的自定义子 Agent。

### Google Antigravity
1. 打开项目工作区后，Antigravity 会自动发现根目录的 `AGENTS.md` / `GEMINI.md`、`.agents/agents/*.md`、`.agents/skills/*/SKILL.md`、`.agents/workflows/*.md` 与 `.agents/hooks.json`。
2. 如需手动触发工作流，可在聊天中输入 `/feature-delivery`、`/bug-fix`、`/protocol-integration`、`/legacy-onboarding` 或 `/handoff`。
