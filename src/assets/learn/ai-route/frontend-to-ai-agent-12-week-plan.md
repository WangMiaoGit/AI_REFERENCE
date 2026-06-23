---
id: frontend-to-ai-agent-12-week-plan
title: 前端转 AI Agent 开发：12 周持续学习计划
category: AI 路线
level: 入门到实战
source: 自整理
date: 2026-06-16
readTime: 18 min
description: 面向前端开发者的 AI Agent 开发 12 周学习计划，包含每周学习目标、学习内容、学习地址、实践任务和明确产出。
tags:
  - 前端转型
  - AI Agent
  - 学习计划
  - RAG
  - LLM
---

# 前端转 AI Agent 开发：12 周持续学习计划

> 适用人群：已有前端开发基础，希望转向 AI 应用开发、RAG、AI Agent、LLM 应用工程方向的开发者。  
> 总目标：用 12 周完成从 LLM API 到 RAG，再到 Agent 工程化项目的完整闭环。

---

## 一、总目标

12 周后，至少完成 3 个可展示成果：

```txt
1. AI Chat 流式对话 Demo
2. Markdown 知识库 RAG 问答系统
3. AI 学习助手 Agent 原型
```

最终项目方向：

```txt
个人 AI 学习知识库 + RAG 问答 + Agent 学习规划系统
```

这条路线更适合前端开发者，因为它能复用已有能力：

- Vue / React 组件开发
- API 对接
- 状态管理
- SSE / WebSocket / 流式输出
- 前端工程化
- 产品交互体验

---

## 二、第 1 周：LLM 基础认知与 AI 开发地图

### 学习目标

建立大模型应用开发的整体认知，知道接下来要学什么。

### 学习内容

重点理解：

- LLM 是什么
- ChatGPT / Claude / Gemini / DeepSeek / Qwen 的区别
- Token 是什么
- Context Window 是什么
- Temperature / Top-p 是什么
- Prompt 是什么
- Embedding 是什么
- RAG 是什么
- Agent 是什么
- AI 应用开发和算法训练的区别

### 学习地址

| 内容 | 地址 |
|---|---|
| mlabonne LLM Course | https://github.com/mlabonne/llm-course |
| HuggingFace NLP Course | https://huggingface.co/learn/nlp-course |
| AgentGuide | https://adongwanai.github.io/AgentGuide/ |
| OpenAI API 文档 | https://platform.openai.com/docs |
| DeepSeek API 文档 | https://api-docs.deepseek.com/ |

### 实践任务

1. 整理一篇笔记：前端工程师需要理解的 LLM 基础概念
2. 对比 3 个模型平台：DeepSeek、OpenAI、通义千问
3. 整理一张 AI Agent 技术地图

### 本周产出

```txt
Markdown 笔记：《前端工程师需要理解的 LLM 基础概念》
```

建议收录到知识库：

```txt
src/assets/learn/common/frontend-llm-basic.md
```

---

## 三、第 2 周：LLM API 调用与基础聊天应用

### 学习目标

掌握大模型 API 调用方式，能做一个基础 AI Chat。

### 学习内容

重点学习：

- API Key 管理
- OpenAI Compatible API
- Chat Completions
- messages 格式
- system / user / assistant role
- 多轮对话上下文
- 错误处理
- Loading 状态

### 学习地址

| 内容 | 地址 |
|---|---|
| OpenAI Chat API | https://platform.openai.com/docs/guides/text |
| DeepSeek API | https://api-docs.deepseek.com/ |
| 通义千问 API | https://help.aliyun.com/zh/model-studio/ |
| Vercel AI SDK | https://sdk.vercel.ai/docs |

### 实践任务

1. 用 JavaScript 调用一个 LLM API
2. 实现一个普通聊天页面
3. 支持多轮对话
4. 增加错误提示
5. 增加清空对话功能

### 本周产出

```txt
AI Chat 基础 Demo
```

功能要求：

```txt
输入问题
模型返回答案
支持多轮对话
支持清空上下文
支持错误提示
```

---

## 四、第 3 周：流式输出与前端对话体验

### 学习目标

掌握前端 AI 应用最核心的交互能力：流式响应。

### 学习内容

重点学习：

- SSE
- Fetch Stream
- ReadableStream
- 打字机效果
- 停止生成
- 重新生成
- 消息状态管理
- Token 输出过程中的 UI 状态

### 学习地址

| 内容 | 地址 |
|---|---|
| MDN Streams API | https://developer.mozilla.org/en-US/docs/Web/API/Streams_API |
| MDN Server-Sent Events | https://developer.mozilla.org/en-US/docs/Web/API/Server-sent_events |
| Vercel AI SDK Streaming | https://sdk.vercel.ai/docs/ai-sdk-ui/streaming |

### 实践任务

1. 把第 2 周的 Chat Demo 改成流式输出
2. 增加“停止生成”按钮
3. 增加“重新生成”按钮
4. 优化消息气泡、Loading、错误状态

### 本周产出

```txt
支持流式输出的 AI Chat UI
```

建议项目命名：

```txt
ai-stream-chat-demo
```

---

## 五、第 4 周：Prompt 工程与结构化输出

### 学习目标

让模型按照指定格式稳定输出。

### 学习内容

重点学习：

- System Prompt
- Few-shot
- Chain-of-Thought
- ReAct 基础思想
- JSON 输出
- Schema 设计
- 分类任务
- 信息提取
- 摘要任务
- Prompt 注入风险

### 学习地址

| 内容 | 地址 |
|---|---|
| OpenAI Prompt Engineering | https://platform.openai.com/docs/guides/prompt-engineering |
| Anthropic Prompt Engineering | https://docs.anthropic.com/en/docs/build-with-claude/prompt-engineering/overview |
| Prompt Engineering Guide | https://www.promptingguide.ai/ |
| AgentGuide | https://adongwanai.github.io/AgentGuide/ |

### 实践任务

做 5 个 Prompt 模板：

```txt
1. 文章摘要模板
2. 网页内容分析模板
3. 学习路线生成模板
4. JSON 数据抽取模板
5. 技术文章分类模板
```

### 本周产出

```txt
Prompt 模板库
```

建议收录为：

```txt
src/assets/learn/common/prompt-template-library.md
```

---

## 六、第 5 周：Embedding 与向量检索基础

### 学习目标

理解 RAG 的核心基础：向量化和相似度检索。

### 学习内容

重点学习：

- Embedding 是什么
- 文本如何变成向量
- 相似度检索
- Cosine Similarity
- 向量数据库
- Chroma
- FAISS
- pgvector
- 中文 Embedding 模型
- BGE 模型

### 学习地址

| 内容 | 地址 |
|---|---|
| Chroma 文档 | https://docs.trychroma.com/ |
| FAISS | https://github.com/facebookresearch/faiss |
| BGE 模型 | https://huggingface.co/BAAI |
| HuggingFace Embeddings | https://huggingface.co/models?pipeline_tag=feature-extraction |
| LangChain Vector Stores | https://python.langchain.com/docs/integrations/vectorstores/ |

### 实践任务

1. 准备 5 篇 Markdown 文档
2. 对文档进行切分
3. 调用 Embedding 模型生成向量
4. 存入 Chroma 或 FAISS
5. 输入问题，返回最相关的文档片段

### 本周产出

```txt
Markdown 向量检索 Demo
```

---

## 七、第 6 周：RAG 知识库问答系统

### 学习目标

完成一个可以基于资料回答问题的 RAG Demo。

### 学习内容

重点学习完整 RAG 链路：

```txt
文档加载
↓
文档切分
↓
Embedding
↓
向量存储
↓
检索
↓
上下文拼接
↓
LLM 回答
↓
引用来源
```

### 学习地址

| 内容 | 地址 |
|---|---|
| LangChain RAG | https://python.langchain.com/docs/tutorials/rag/ |
| LlamaIndex Docs | https://docs.llamaindex.ai/ |
| Chroma | https://docs.trychroma.com/ |
| mlabonne LLM Course | https://github.com/mlabonne/llm-course |

### 实践任务

1. 读取你的知识库 Markdown
2. 自动切分为 chunks
3. 向量化存储
4. 实现问题检索
5. 把检索结果拼接到 Prompt 中
6. 让模型基于资料回答
7. 返回引用来源

### 本周产出

```txt
个人 Markdown 知识库 RAG 问答系统
```

可以结合当前项目：

```txt
AI Atlas 知识库问答助手
```

---

## 八、第 7 周：Function Calling 与工具调用

### 学习目标

让模型不只是回答问题，而是能调用你定义的工具。

### 学习内容

重点学习：

- Function Calling
- Tool Calling
- Tool Schema
- 函数参数设计
- 工具执行结果回填
- 工具调用失败处理
- 工具权限边界

### 学习地址

| 内容 | 地址 |
|---|---|
| OpenAI Function Calling | https://platform.openai.com/docs/guides/function-calling |
| Anthropic Tool Use | https://docs.anthropic.com/en/docs/agents-and-tools/tool-use/overview |
| LangChain Tools | https://python.langchain.com/docs/concepts/tools/ |
| HuggingFace Agents Course | https://huggingface.co/learn/agents-course |

### 实践任务

实现 3 个工具：

```txt
1. searchKnowledgeBase：搜索本地知识库
2. summarizeArticle：总结文章
3. generateLearningPlan：生成学习计划
```

### 本周产出

```txt
工具调用 Agent Demo
```

功能示例：

```txt
用户：我想学 RAG，推荐资料
Agent：调用 searchKnowledgeBase
Agent：返回相关文章 + 学习建议
```

---

## 九、第 8 周：Agent 基础与 ReAct 模式

### 学习目标

理解 Agent 的基本运行模式。

### 学习内容

重点学习：

- Agent 和 Chatbot 的区别
- ReAct：Reasoning + Acting
- Planning
- Observation
- Action
- Tool Result
- Memory
- 单 Agent 任务流

### 学习地址

| 内容 | 地址 |
|---|---|
| HuggingFace Agents Course | https://huggingface.co/learn/agents-course |
| AI Agents From Zero | https://github.com/didilili/ai-agents-from-zero |
| LangChain Agents | https://python.langchain.com/docs/concepts/agents/ |
| AgentGuide | https://adongwanai.github.io/AgentGuide/ |

### 实践任务

做一个：

```txt
AI 学习助手 Agent
```

功能：

```txt
输入目标：我想 12 周学会 AI Agent 开发
Agent 自动：
1. 分析目标
2. 拆解阶段
3. 搜索知识库
4. 推荐学习资源
5. 输出周计划
```

### 本周产出

```txt
AI 学习助手 Agent 原型
```

---

## 十、第 9 周：LangGraph 工作流

### 学习目标

用状态机方式构建更稳定、可控的 Agent。

### 学习内容

重点学习：

- LangGraph 是什么
- State
- Node
- Edge
- Conditional Edge
- Graph
- Memory
- Human-in-the-loop
- 多步骤任务流

### 学习地址

| 内容 | 地址 |
|---|---|
| LangGraph 文档 | https://langchain-ai.github.io/langgraph/ |
| LangGraph Tutorials | https://langchain-ai.github.io/langgraph/tutorials/ |
| LangChain Academy | https://academy.langchain.com/ |

### 实践任务

把第 8 周的 AI 学习助手改成 LangGraph 流程：

```txt
用户输入目标
↓
分析学习基础
↓
检索知识库
↓
生成学习路线
↓
生成每周任务
↓
输出结果
```

### 本周产出

```txt
LangGraph AI 学习助手
```

---

## 十一、第 10 周：Multi-Agent 与任务协作

### 学习目标

理解多个 Agent 如何分工协作。

### 学习内容

重点学习：

- Multi-Agent 是什么
- Supervisor / Worker 模式
- Planner Agent
- Researcher Agent
- Writer Agent
- Reviewer Agent
- CrewAI
- AutoGen

### 学习地址

| 内容 | 地址 |
|---|---|
| CrewAI Docs | https://docs.crewai.com/ |
| AutoGen Docs | https://microsoft.github.io/autogen/ |
| LangGraph Multi-Agent | https://langchain-ai.github.io/langgraph/concepts/multi_agent/ |

### 实践任务

做一个小型多 Agent 流程：

```txt
Planner Agent：拆解学习目标
Researcher Agent：检索知识库和网络资源
Writer Agent：生成学习计划
Reviewer Agent：检查计划是否合理
```

### 本周产出

```txt
多 Agent 学习规划 Demo
```

---

## 十二、第 11 周：工程化封装与前后端联调

### 学习目标

把 Agent 从脚本变成可用服务。

### 学习内容

重点学习：

- FastAPI
- Node.js BFF
- REST API
- SSE
- WebSocket
- API Key 环境变量
- 错误处理
- 日志
- 请求限流
- Token 成本控制

### 学习地址

| 内容 | 地址 |
|---|---|
| FastAPI | https://fastapi.tiangolo.com/ |
| Docker | https://docs.docker.com/ |
| Vercel AI SDK | https://sdk.vercel.ai/docs |
| LangSmith | https://docs.smith.langchain.com/ |
| Phoenix | https://docs.arize.com/phoenix |

### 实践任务

1. 用 FastAPI 封装 Agent
2. 前端页面调用 Agent API
3. 支持流式输出
4. 添加错误提示
5. 添加日志记录
6. 使用 `.env` 管理 API Key

### 本周产出

```txt
AI Agent 后端服务 + 前端调用页面
```

---

## 十三、第 12 周：部署、作品集与复盘

### 学习目标

把项目整理成可以展示、可以写进简历的作品集。

### 学习内容

重点学习：

- Docker 部署
- GitHub README
- 项目架构图
- Demo 演示
- 技术博客
- 简历项目描述
- 面试讲解稿
- 项目复盘

### 学习地址

| 内容 | 地址 |
|---|---|
| Docker Docs | https://docs.docker.com/ |
| GitHub Docs | https://docs.github.com/ |
| AgentGuide 面试部分 | https://adongwanai.github.io/AgentGuide/interview/ |
| Vercel | https://vercel.com/docs |

### 实践任务

整理最终项目：

```txt
AI Atlas Agent
```

推荐项目结构：

```txt
AI Atlas Agent
├── AI 导航
├── Markdown 知识库
├── RAG 问答
├── AI 学习助手 Agent
├── 学习路线生成
└── 文章总结
```

### 本周产出

```txt
完整作品集项目
```

包括：

```txt
1. GitHub 仓库
2. README
3. 在线 Demo
4. 项目架构图
5. 技术博客
6. 简历项目描述
```

---

## 十四、每周固定学习节奏

建议每周按照这个节奏执行：

### 周一：概念学习

```txt
看文档 / 视频 / 课程
整理关键概念
```

### 周二：代码实践

```txt
跟着官方示例跑通 Demo
```

### 周三：改造成自己的 Demo

```txt
把示例迁移到自己的项目或场景
```

### 周四：功能增强

```txt
增加错误处理、状态管理、UI 交互
```

### 周五：总结沉淀

```txt
写 Markdown 笔记
收录到知识库
```

### 周六：项目整合

```txt
把本周能力合并到 AI Atlas 项目
```

### 周日：复盘计划

```txt
复盘本周问题
整理下周任务
```

---

## 十五、每周产出清单

| 周次 | 核心主题 | 产出 |
|---|---|---|
| 第 1 周 | LLM 基础 | LLM 基础认知笔记 |
| 第 2 周 | API 调用 | AI Chat Demo |
| 第 3 周 | 流式输出 | Streaming Chat UI |
| 第 4 周 | Prompt 工程 | Prompt 模板库 |
| 第 5 周 | Embedding | 向量检索 Demo |
| 第 6 周 | RAG | Markdown RAG 问答系统 |
| 第 7 周 | Function Calling | 工具调用 Agent |
| 第 8 周 | ReAct Agent | AI 学习助手 Agent 原型 |
| 第 9 周 | LangGraph | LangGraph 工作流 Agent |
| 第 10 周 | Multi-Agent | 多 Agent 学习规划 Demo |
| 第 11 周 | 工程化 | Agent API 服务 |
| 第 12 周 | 作品集 | 可展示完整项目 |

---

## 十六、最终建议

这条路线不要只看资料，必须坚持每周产出。

每周最低要求：

```txt
1 篇 Markdown 笔记
1 个可运行 Demo
1 次项目整合
```

最终目标不是“学完课程”，而是完成：

```txt
AI Atlas Agent：个人 AI 学习知识库 + RAG 问答 + Agent 学习助手
```

---

## 十七、推荐主线资源

| 资源 | 地址 | 用途 |
|---|---|---|
| mlabonne LLM Course | https://github.com/mlabonne/llm-course | LLM 主线课程 |
| AgentGuide | https://adongwanai.github.io/AgentGuide/ | AI Agent 路线、项目和面试 |
| AI Agents From Zero | https://github.com/didilili/ai-agents-from-zero | 从零理解 Agent 代码 |
| HuggingFace Agents Course | https://huggingface.co/learn/agents-course | Agent 专项课程 |
| LangChain | https://python.langchain.com/ | RAG / Agent 框架 |
| LangGraph | https://langchain-ai.github.io/langgraph/ | Agent 工作流 |
