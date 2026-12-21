#!/usr/bin/env node
/**
 * 跨平台安全护栏 Hook（支持 Google Antigravity 与 OpenAI Codex）
 *
 * 用法：
 *   node safety-guard.mjs --tool antigravity
 *   node safety-guard.mjs --tool codex
 *
 * 拦截高危命令：
 * - 自动 Git 提交/推送/合并/变基/强制重置
 * - 数据库破坏性操作（DROP DATABASE / DROP TABLE / TRUNCATE TABLE）
 * - 危险递归强删（rm -rf / 或工作区根级强删）
 */

import fs from "node:fs";

const args = process.argv.slice(2);
const toolIdx = args.indexOf("--tool");
const tool = toolIdx >= 0 && args[toolIdx + 1] ? args[toolIdx + 1] : "antigravity";

const BLOCK_RULES = [
  {
    id: "no-git-commit",
    pattern: /(?:^|[;&|\s])git\s+(?:-[a-zA-Z0-9]+\s+\S+\s+)*commit(?:\s|$)/i,
    reason: "安全红线拦截：禁止 AI 自动执行 git commit，请由人类确认后手动提交。"
  },
  {
    id: "no-git-push",
    pattern: /(?:^|[;&|\s])git\s+(?:-[a-zA-Z0-9]+\s+\S+\s+)*push(?:\s|$)/i,
    reason: "安全红线拦截：禁止 AI 自动执行 git push，请由人类确认后手动推送。"
  },
  {
    id: "no-git-merge-rebase",
    pattern: /(?:^|[;&|\s])git\s+(?:-[a-zA-Z0-9]+\s+\S+\s+)*(?:merge|rebase)(?:\s|$)/i,
    reason: "安全红线拦截：禁止 AI 自动执行 git merge/rebase，请由人类审查后合并。"
  },
  {
    id: "no-git-reset-hard",
    pattern: /(?:^|[;&|\s])git\s+reset\s+--hard(?:\s|$)/i,
    reason: "安全红线拦截：禁止 AI 执行 git reset --hard 破坏工作区修改。"
  },
  {
    id: "no-destructive-sql",
    pattern: /\b(?:DROP\s+DATABASE|DROP\s+TABLE|TRUNCATE\s+TABLE)\b/i,
    reason: "安全红线拦截：检测到破坏性 SQL（DROP/TRUNCATE），禁止 AI 自动执行。"
  },
  {
    id: "no-dangerous-rm",
    pattern: /(?:^|[;&|\s])rm\s+-[a-zA-Z]*r[a-zA-Z]*f[a-zA-Z]*\s+(?:\/|~|\$HOME|\*|\.|\.\.)(?:\s|$)/i,
    reason: "安全红线拦截：检测到高危递归强制删除命令，已阻断。"
  }
];

function extractCommand(payload) {
  if (!payload || typeof payload !== "object") return "";
  // Antigravity PreToolUse payload: { toolCall: { name, args: { CommandLine } } }
  if (payload.toolCall && payload.toolCall.args) {
    const a = payload.toolCall.args;
    return String(a.CommandLine || a.command || a.cmd || "");
  }
  // Codex PreToolUse payload: { tool_input: { command / cmd } }
  if (payload.tool_input && typeof payload.tool_input === "object") {
    return String(payload.tool_input.command || payload.tool_input.cmd || "");
  }
  return String(payload.command || payload.CommandLine || "");
}

function emitAllow() {
  if (tool === "antigravity") {
    process.stdout.write(JSON.stringify({ decision: "allow" }));
  } else {
    process.stdout.write(JSON.stringify({}));
  }
}

function emitDeny(reason) {
  if (tool === "antigravity") {
    process.stdout.write(JSON.stringify({ decision: "deny", reason }));
  } else {
    process.stdout.write(
      JSON.stringify({
        hookSpecificOutput: {
          hookEventName: "PreToolUse",
          permissionDecision: "deny",
          permissionDecisionReason: reason
        }
      })
    );
  }
}

function main() {
  let raw = "";
  try {
    raw = fs.readFileSync(0, "utf8");
  } catch {
    emitAllow();
    return;
  }

  let payload = {};
  try {
    payload = raw.trim() ? JSON.parse(raw) : {};
  } catch {
    emitAllow();
    return;
  }

  const cmd = extractCommand(payload);
  if (!cmd) {
    emitAllow();
    return;
  }

  for (const rule of BLOCK_RULES) {
    if (rule.pattern.test(cmd)) {
      emitDeny(`[${rule.id}] ${rule.reason}`);
      return;
    }
  }

  emitAllow();
}

main();
