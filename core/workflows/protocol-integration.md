---
description: 新硬件/物联网/视频设备协议接入、离线报文回放与防御式解析器开发工作流
---

# Workflow: 新设备协议接入 (`protocol-integration`)

1. **协议核对与字节验算**：
   - 派发 `protocol-specialist`（只读）按 `iot-protocol-integration` 技能核对厂商文档与脱敏真实报文，输出字段映射表、校验和验算结果、文档歧义清单与离线测试样本。
2. **人工核实歧义与安全边界**：
   - 将文档冲突项及任何涉及真实设备控制指令的安全确认点提交人类核实。
3. **解析器实现与离线回放测试**：
   - 派发 `backend-engineer` 实现防御式编解码器与至少 6 类离线回放用例（正常、粘包/半包、错校验、畸形超长帧、未知命令字、重复/乱序），运行定向测试。
4. **独立安全与内存泄漏审查**：
   - 派发 `qa-reviewer` 重点审查 `ByteBuf`/资源释放、OOM 防护、并发安全与控制指令鉴权。
5. **协议知识归档**：
   - 主会话更新 `docs/ai-kb/protocols.md` 与 `docs/ai-kb/handoff/LATEST.md`。
