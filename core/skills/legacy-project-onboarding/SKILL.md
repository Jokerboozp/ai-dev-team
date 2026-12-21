---
name: legacy-project-onboarding
description: 系统化接手陌生 Java/Go/IoT 历史项目，分模块梳理架构、业务链路、数据库、接口、设备通信与技术债务，并沉淀到 docs/ai-kb/。
---

# Skill: 接手陌生历史项目全量梳理 (`legacy-project-onboarding`)

## 适用时机
当用户刚接手一个陌生或缺乏文档的历史项目，需要快速建立长期可维护的项目认知与知识库时激活本技能。

## 标准执行步骤

### 第 1 步：快速测绘骨架（主会话或 `codebase-analyst`）
1. 读取根目录构建文件（`pom.xml` / `build.gradle` / `go.mod` / `package.json`）、`README.md` 与目录树（深度 <= 3）。
2. 识别：
   - 核心语言、框架版本、模块划分（多模块 Maven/Gradle 或单模块）。
   - 配置文件（`application*.yml`、不含敏感密钥），提取中间件清单（MySQL/PG/Oracle、Redis、Kafka、MQTT、InfluxDB、Nacos 等）。

### 第 2 步：并行分面深度取证（最多 3 个只读 `codebase-analyst` 并行）
> 派发时必须使用轻量高速模型：Antigravity 调用 `invoke_subagent` 显式传 `Model: "Gemini Helium (High)"`（禁止 `inherit`）；Codex 使用 `codebase-analyst` (`gpt-6.1-terra` high)。

将大型历史项目拆分为 3 个互不重叠的只读调研切片：
- **切片 A（业务与接口）**：Controller/API 清单、核心 Service 业务域、鉴权方式、全局异常处理。
- **切片 B（数据与任务）**：Entity/Mapper/DDL 表关系、核心索引、Redis Key 前缀、MQ 主题/消费者、定时任务（`@Scheduled`/XXL-JOB/Quartz）。
- **切片 C（设备与外部依赖）**：Netty/MQTT/TCP/Modbus/GB28181 接入入口、设备上下线状态流转、第三方 HTTP/RPC 依赖、测试覆盖现状与明显技术债。

### 第 3 步：证据汇总与知识库落盘（由 `tech-lead` 统一写入）
将上述带 `file:line` 证据的结论写入 `docs/ai-kb/`（控制单文件精炼，不粘贴大段源码）：
1. `docs/ai-kb/INDEX.md`：更新导航索引与各文件一句话摘要。
2. `docs/ai-kb/architecture.md`：技术栈、模块拓扑、外部依赖、核心消息/数据流图。
3. `docs/ai-kb/database.md`：核心表清单、主键/关联关系、关键索引与已知 SQL 隐患。
4. `docs/ai-kb/protocols.md`（若涉及设备/视频）：协议类型、入口类、上下线判定逻辑。
5. `docs/ai-kb/tech-debt.md`：按 P0/P1/P2 列出历史遗留隐患、缺失测试的脆弱模块与“严禁轻动区域”。

### 第 4 步：向人类交付“接手体检报告”
汇报内容包含：
- 项目整体健康度评估与最需要警惕的 3 个历史坑。
- 已生成的知识库文件清单。
- 建议优先补充测试或文档的 1–3 个核心链路。
