# Cross-Tool AI Dev Team（跨 AI 编程工具固定研发团队体系）

一套面向**单人后端 / 小型研发团队**（Java + Go + 物联网/无人机平台）的长期可复用、跨工具（**OpenAI Codex** + **Google Antigravity**，兼顾未来迁移至 **Claude Code** 等）固定 AI 研发团队配置工程。

## 核心设计理念

1. **单一事实来源（SSoT）**：所有 Agent 角色定义、核心宪法、专业 Skills、工作流、模板与安全护栏统一维护在 `core/` 目录，通过零依赖 Node.js CLI 一键编译同步为 Codex (`.codex/`) 与 Antigravity (`.agents/`) 原生格式。
2. **精简高内聚，拒绝角色膨胀**：日常固定 **1 主调度 + 4 核心子 Agent**（按需开启第 5 个协议专家），把大量领域知识（物联网协议、历史项目考古、代码审查清单、根因分析、技术成长教练、跨工具交接）下沉为按需加载的 **Skills**。
3. **无侵入接入已有项目**：支持 `--no-git-track`，自动写入 `.git/info/exclude`，不污染公司历史仓库的 Git 历史。
4. **安全护栏工程化**：除提示词约束外，提供跨平台 `safety-guard.mjs` PreToolUse Hook，硬拦截 `git commit/push/merge/reset --hard`、破坏性 SQL 与高危删文件命令。

## 模型分层策略

| 层级 | 适用角色 | OpenAI Codex | Google Antigravity |
| :--- | :--- | :--- | :--- |
| **轻量高速模型** | `codebase-analyst`（只读代码探索与架构分析） | `gpt-6.1-terra` (`reasoning_effort = "high"`, GPT 6.1 Terra High) | `Gemini Helium (High)` |
| **旗舰高推理模型** | `tech-lead`、`architect-designer`、`backend-engineer`、`qa-reviewer`、`debug-investigator`、`protocol-specialist` | `gpt-6.3-astra` (`reasoning_effort = "high"`, GPT 6.3 Astra High) | `Gemini Neon (High)` |

## 目录结构

```text
ai-dev-team/
├── core/
│   ├── agents/          # 公共 Agent 角色定义（YAML frontmatter + 完整 22 节工程提示词）
│   ├── rules/           # 核心团队宪法与 L0-L3 调度规则
│   ├── skills/          # 6 个跨工具共享 Agent Skills（Codex & Antigravity 通用）
│   ├── workflows/       # 5 个核心研发工作流 SOP
│   ├── templates/       # 知识库、任务板、ADR、交接单、CR、Bug 复盘模板
│   └── hooks/           # 跨平台安全护栏 Hook 脚本（safety-guard.mjs）
├── scripts/
│   ├── ai-team.mjs      # 安装 / 初始化 / 同步 / 校验 / 交接 / 卸载 CLI（零依赖）
│   └── test-ai-team.mjs # 端到端自动化测试套件
├── examples/
│   └── sample-project/  # 已编译生成的完整 Codex + Antigravity 项目级配置样例
├── docs/
│   ├── INSTALL.md       # 详细安装与首次启用指南
│   ├── UPGRADE.md       # 配置升级、同步与安全卸载指南
│   └── EXAMPLES.md      # 8 大真实研发场景实战指令示例
├── ai-team.ps1          # Windows PowerShell 快捷入口
├── ai-team.sh           # macOS / Linux Bash 快捷入口
└── README.md
```

## 快速开始（30 秒上手）

> 前置要求：Node.js >= 18（已验证于 Node v26），Git。

```powershell
# 1. 运行自动化测试，确认本机环境与配置完好
node scripts/test-ai-team.mjs

# 2. （可选）全局安装到 ~/.codex/ 与 ~/.gemini/config/
.\ai-team.ps1 install --include-optional

# 3. 为新项目初始化 AI 研发团队
.\ai-team.ps1 init D:\work\my-iot-platform --include-optional

# 4. 为已有公司历史项目“无侵入”接入（不污染 git status）
.\ai-team.ps1 init D:\work\legacy-drone-sys --no-git-track --include-optional

# 5. 校验目标项目的所有配置语法与安全 Hook
.\ai-team.ps1 validate D:\work\my-iot-platform
```

## 更多文档
- 安装与客户端启用说明：[docs/INSTALL.md](./docs/INSTALL.md)
- 升级、同步与卸载说明：[docs/UPGRADE.md](./docs/UPGRADE.md)
- 8 大核心场景实战示例：[docs/EXAMPLES.md](./docs/EXAMPLES.md)
