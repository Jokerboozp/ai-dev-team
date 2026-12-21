#!/usr/bin/env node
/**
 * 自动化验收测试套件：验证 ai-team.mjs 全生命周期与安全护栏 Hook
 */

import assert from "node:assert/strict";
import fs from "node:fs";
import os from "node:os";
import path from "node:path";
import { fileURLToPath } from "node:url";
import { execFileSync } from "node:child_process";

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const CLI = path.join(__dirname, "ai-team.mjs");
const HOOK = path.resolve(__dirname, "..", "core", "hooks", "safety-guard.mjs");

function runCli(args) {
  return execFileSync(process.execPath, [CLI, ...args], { encoding: "utf8" });
}

function runHook(tool, payload) {
  const out = execFileSync(process.execPath, [HOOK, "--tool", tool], {
    input: JSON.stringify(payload),
    encoding: "utf8"
  });
  return JSON.parse(out);
}

const tmpBase = fs.mkdtempSync(path.join(os.tmpdir(), "ai-team-test-"));
const fakeHome = path.join(tmpBase, "home");
const fakeProj = path.join(tmpBase, "demo-iot-project");

try {
  console.log("1. 测试全局安装 (install --home <isolated>)...");
  runCli(["install", "--home", fakeHome, "--include-optional"]);
  assert.ok(fs.existsSync(path.join(fakeHome, ".codex", "agents", "backend-engineer.toml")));
  assert.ok(fs.existsSync(path.join(fakeHome, ".codex", "agents", "protocol-specialist.toml")));
  assert.ok(fs.existsSync(path.join(fakeHome, ".gemini", "config", "agents", "qa-reviewer.md")));
  assert.ok(fs.existsSync(path.join(fakeHome, ".gemini", "config", "skills", "iot-protocol-integration", "SKILL.md")));

  console.log("2. 测试项目初始化 (init) 与无侵入 exclude...");
  fs.mkdirSync(path.join(fakeProj, ".git", "info"), { recursive: true });
  runCli(["init", fakeProj, "--no-git-track"]);
  assert.ok(fs.existsSync(path.join(fakeProj, "AGENTS.md")));
  assert.ok(fs.existsSync(path.join(fakeProj, "GEMINI.md")));
  assert.ok(fs.existsSync(path.join(fakeProj, ".codex", "config.toml")));
  assert.ok(fs.existsSync(path.join(fakeProj, ".codex", "agents", "architect-designer.toml")));
  assert.ok(fs.existsSync(path.join(fakeProj, ".agents", "agents", "debug-investigator.md")));
  assert.ok(fs.existsSync(path.join(fakeProj, "docs", "ai-kb", "INDEX.md")));
  const excludeText = fs.readFileSync(path.join(fakeProj, ".git", "info", "exclude"), "utf8");
  assert.ok(excludeText.includes(".codex/"));
  assert.ok(excludeText.includes(".agents/"));

  console.log("3. 测试 sync 保留用户自定义区块与知识库内容...");
  const agentsMdPath = path.join(fakeProj, "AGENTS.md");
  const originalAgentsMd = fs.readFileSync(agentsMdPath, "utf8");
  const customized = originalAgentsMd.replace(
    "- 严禁修改的核心目录或敏感配置：`<按需填写>`",
    "- 严禁修改的核心目录：`/legacy-drone-sdk/`"
  );
  fs.writeFileSync(agentsMdPath, customized, "utf8");

  const kbIndexPath = path.join(fakeProj, "docs", "ai-kb", "INDEX.md");
  fs.writeFileSync(kbIndexPath, "# 自定义项目知识库\n保留我！\n", "utf8");

  runCli(["sync", fakeProj]);
  const syncedAgentsMd = fs.readFileSync(agentsMdPath, "utf8");
  assert.ok(syncedAgentsMd.includes("/legacy-drone-sdk/"), "sync 必须保留 PROJECT_CUSTOM 区块");
  assert.ok(fs.readFileSync(kbIndexPath, "utf8").includes("保留我！"), "sync 绝不能覆盖已有知识库");

  console.log("4. 测试配置语法与完整性校验 (validate)...");
  const validateOut = runCli(["validate", fakeProj]);
  assert.ok(validateOut.includes("[OK]"));

  console.log("5. 测试跨工具交接单生成 (handoff)...");
  runCli(["handoff", fakeProj, "--from", "codex"]);
  const handoffText = fs.readFileSync(path.join(fakeProj, "docs", "ai-kb", "handoff", "LATEST.md"), "utf8");
  assert.ok(handoffText.includes("codex"));

  console.log("6. 测试安全护栏 Hook（Antigravity & Codex 拦截与放行）...");
  const denyAgyPush = runHook("antigravity", { toolCall: { name: "run_command", args: { CommandLine: "git push origin main" } } });
  assert.equal(denyAgyPush.decision, "deny");
  const denyAgySql = runHook("antigravity", { toolCall: { name: "run_command", args: { CommandLine: "mysql -e 'DROP TABLE devices;'" } } });
  assert.equal(denyAgySql.decision, "deny");
  const allowAgyTest = runHook("antigravity", { toolCall: { name: "run_command", args: { CommandLine: "mvn test -Dtest=DeviceAlarmTest" } } });
  assert.equal(allowAgyTest.decision, "allow");

  const denyCodexCommit = runHook("codex", { tool_input: { command: "git commit -m 'auto'" } });
  assert.equal(denyCodexCommit?.hookSpecificOutput?.permissionDecision, "deny");
  const allowCodexDiff = runHook("codex", { tool_input: { command: "git diff --stat" } });
  assert.deepEqual(allowCodexDiff, {});

  console.log("7. 测试安全卸载 (uninstall) 保留知识库与业务代码...");
  fs.writeFileSync(path.join(fakeProj, "UserApp.java"), "class UserApp {}", "utf8");
  runCli(["uninstall", fakeProj]);
  assert.ok(!fs.existsSync(path.join(fakeProj, "AGENTS.md")));
  assert.ok(!fs.existsSync(path.join(fakeProj, ".codex", "config.toml")));
  assert.ok(fs.existsSync(path.join(fakeProj, "UserApp.java")), "卸载不得删除用户业务代码");
  assert.ok(fs.existsSync(kbIndexPath), "卸载不得删除项目知识库");

  console.log("\n[ALL TESTS PASSED] 全部 7 项自动化测试通过！");
} finally {
  fs.rmSync(tmpBase, { recursive: true, force: true });
}
