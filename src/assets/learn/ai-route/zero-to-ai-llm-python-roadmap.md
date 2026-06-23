---
id: zero-to-ai-llm-python-roadmap
title: 零基础学习 AI 大模型路线：Python 主线版
category: AI 路线
level: 零基础到实战
source: 自整理
date: 2026-06-16
readTime: 20 min
description: 面向零基础学习者的 AI 大模型开发路线，以 Python 为主线，覆盖 Python 基础、LLM API、Prompt、RAG、Agent、LangGraph、FastAPI 和完整项目实践。
tags:
  - 零基础
  - Python
  - AI 大模型
  - RAG
  - AI Agent
---

# 零基础学习 AI 大模型路线：Python 主线版

> 适用人群：没有 AI 基础、没有 Python 基础，但希望系统学习大模型应用开发、RAG 和 AI Agent 的学习者。  
> 开发语言：Python。  
> 路线目标：从 Python 基础开始，逐步掌握 LLM API、Prompt 工程、RAG、Agent、LangGraph 和 FastAPI 工程化能力。

---

## 一、当前已有路线说明

当前已有的「前端转 AI Agent 开发」路线不是 Node 路线。

更准确地说，它是：

```txt
前端开发者路线
核心基础：Vue / JavaScript / TypeScript
AI 接入：LLM API、Prompt、RAG、Agent
后端补充：Python / FastAPI
工程化：前端页面 + API 服务 + Agent 服务
```

也就是说，已有路线更适合有前端基础的人。

而本路线是：

```txt
零基础 Python 主线 AI 大模型路线
```

它会从 Python 编程基础开始，不要求已有前端或后端经验。

---

## 二、总路线

建议按 12 个阶段学习：

```txt
阶段 1：Python 编程基础
阶段 2：Python 工程基础
阶段 3：AI / 机器学习基础认知
阶段 4：大模型 LLM 基础
阶段 5：Python 调用 LLM API
阶段 6：Prompt 工程
阶段 7：Embedding 与向量检索
阶段 8：RAG 知识库问答
阶段 9：AI Agent 与工具调用
阶段 10：LangGraph Agent 工作流
阶段 11：FastAPI 工程化
阶段 12：完整作品集项目
```

最终目标不是训练大模型，而是先成为：

```txt
AI 应用开发工程师
LLM 应用开发工程师
RAG 开发工程师
AI Agent 开发工程师
```

---

## 三、阶段 1：Python 编程基础

### 学习目标

具备能读写 Python 脚本的能力。

### 学习内容

必须掌握：

```txt
变量
字符串
数字
列表 list
字典 dict
元组 tuple
集合 set
条件判断 if
循环 for / while
函数
模块导入
文件读写
异常处理
JSON 处理
```

### 学习地址

| 内容 | 地址 |
|---|---|
| Python 官方中文教程 | https://docs.python.org/zh-cn/3/tutorial/ |
| 菜鸟教程 Python | https://www.runoob.com/python3/python3-tutorial.html |
| 廖雪峰 Python 教程 | https://www.liaoxuefeng.com/wiki/1016959663602400 |
| 尚硅谷 Python | B 站搜索：尚硅谷 Python |

### 实践任务

完成这些小练习：

```txt
1. 写一个命令行计算器
2. 写一个读取 txt 文件并统计词频的脚本
3. 写一个读取 JSON 文件并格式化输出的脚本
4. 写一个批量重命名文件的小工具
5. 写一个简单的待办事项管理脚本
```

### 阶段产出

```txt
Python 基础练习合集
```

建议文件夹：

```txt
python-basic-practice/
```

---

## 四、阶段 2：Python 工程基础

### 学习目标

从“能写脚本”升级到“能写小项目”。

### 学习内容

重点掌握：

```txt
虚拟环境 venv
pip 包管理
requirements.txt
项目目录结构
环境变量 .env
requests / httpx
日志 logging
类型注解 typing
dataclass
pydantic 基础
```

### 学习地址

| 内容 | 地址 |
|---|---|
| venv 官方文档 | https://docs.python.org/zh-cn/3/library/venv.html |
| pip 文档 | https://pip.pypa.io/en/stable/ |
| requests 文档 | https://requests.readthedocs.io/ |
| httpx 文档 | https://www.python-httpx.org/ |
| Pydantic 文档 | https://docs.pydantic.dev/ |

### 实践任务

做一个：

```txt
命令行网页内容抓取器
```

功能：

```txt
输入 URL
请求网页内容
提取标题
提取正文片段
保存为 Markdown 文件
```

### 阶段产出

```txt
Python URL 内容抓取工具
```

---

## 五、阶段 3：AI 与机器学习基础认知

### 学习目标

理解 AI、大模型、机器学习、深度学习之间的关系。

不需要一开始深入数学，但要知道基本概念。

### 学习内容

重点理解：

```txt
AI 是什么
机器学习是什么
深度学习是什么
神经网络是什么
Transformer 是什么
NLP 是什么
大语言模型是什么
训练和推理的区别
参数量是什么
Token 是什么
上下文窗口是什么
```

### 学习地址

| 内容 | 地址 |
|---|---|
| HuggingFace NLP Course | https://huggingface.co/learn/nlp-course |
| 动手学深度学习 | https://zh.d2l.ai/ |
| 李宏毅机器学习 | B 站搜索：李宏毅机器学习 |
| 吴恩达机器学习 | Coursera 搜索：Machine Learning Andrew Ng |

### 实践任务

整理一篇笔记：

```txt
《零基础理解 AI、大模型和机器学习》
```

### 阶段产出

```txt
AI 基础概念笔记
```

---

## 六、阶段 4：大模型 LLM 基础

### 学习目标

理解大模型应用开发中的核心概念。

### 学习内容

必须掌握：

```txt
LLM
Token
Prompt
System Prompt
User Prompt
Assistant Message
Temperature
Top-p
Context Window
Embedding
RAG
Function Calling
Agent
Hallucination 幻觉
```

### 学习地址

| 内容 | 地址 |
|---|---|
| mlabonne LLM Course | https://github.com/mlabonne/llm-course |
| OpenAI 文档 | https://platform.openai.com/docs |
| DeepSeek API 文档 | https://api-docs.deepseek.com/ |
| HuggingFace Learn | https://huggingface.co/learn |
| AgentGuide | https://adongwanai.github.io/AgentGuide/ |

### 实践任务

整理一篇：

```txt
《大模型应用开发核心概念速查表》
```

内容包括：

```txt
Token 是什么
Prompt 是什么
RAG 是什么
Agent 是什么
Embedding 是什么
Function Calling 是什么
```

### 阶段产出

```txt
LLM 核心概念笔记
```

---

## 七、阶段 5：Python 调用 LLM API

### 学习目标

能用 Python 调用大模型 API，完成基础对话。

### 学习内容

重点学习：

```txt
API Key 配置
OpenAI Compatible API
Chat Completions
messages 结构
system / user / assistant
多轮对话
流式输出
错误处理
```

### 学习地址

| 内容 | 地址 |
|---|---|
| OpenAI API | https://platform.openai.com/docs |
| DeepSeek API | https://api-docs.deepseek.com/ |
| 通义千问 API | https://help.aliyun.com/zh/model-studio/ |
| Kimi API | https://platform.moonshot.cn/docs |

### 实践任务

写 5 个 Python 小脚本：

```txt
1. 基础问答脚本
2. 多轮对话脚本
3. 流式输出脚本
4. 文章摘要脚本
5. JSON 结构化输出脚本
```

### 阶段产出

```txt
Python LLM API 调用示例合集
```

---

## 八、阶段 6：Prompt 工程

### 学习目标

让模型按你的要求稳定输出。

### 学习内容

重点学习：

```txt
System Prompt
Few-shot
角色设定
任务拆解
结构化输出
JSON 输出
Prompt 模板
Prompt 注入
幻觉控制
```

### 学习地址

| 内容 | 地址 |
|---|---|
| Prompt Engineering Guide | https://www.promptingguide.ai/ |
| OpenAI Prompt Engineering | https://platform.openai.com/docs/guides/prompt-engineering |
| Anthropic Prompt Engineering | https://docs.anthropic.com/en/docs/build-with-claude/prompt-engineering/overview |

### 实践任务

写 6 个 Prompt 模板：

```txt
1. 文章摘要 Prompt
2. 技术文章分析 Prompt
3. 学习路线生成 Prompt
4. JSON 数据抽取 Prompt
5. 面试题生成 Prompt
6. 错误日志分析 Prompt
```

### 阶段产出

```txt
Prompt 模板库
```

---

## 九、阶段 7：Embedding 与向量检索

### 学习目标

理解 RAG 的基础：把文本变成向量，并能检索相似内容。

### 学习内容

重点学习：

```txt
Embedding 是什么
文本向量化
相似度搜索
余弦相似度
向量数据库
Chroma
FAISS
Milvus
BGE Embedding
Reranker
```

### 学习地址

| 内容 | 地址 |
|---|---|
| Chroma 文档 | https://docs.trychroma.com/ |
| FAISS | https://github.com/facebookresearch/faiss |
| BGE 模型 | https://huggingface.co/BAAI |
| LangChain Vector Stores | https://python.langchain.com/docs/integrations/vectorstores/ |

### 实践任务

做一个：

```txt
Markdown 文档向量检索 Demo
```

流程：

```txt
读取 Markdown
切分文本
生成 Embedding
存入 Chroma
输入问题
返回相关片段
```

### 阶段产出

```txt
本地 Markdown 向量检索系统
```

---

## 十、阶段 8：RAG 知识库问答

### 学习目标

完成一个可以基于自己资料回答问题的 RAG 系统。

### 学习内容

完整 RAG 链路：

```txt
文档加载
文档切分
Embedding
向量存储
检索
Rerank
上下文拼接
LLM 回答
引用来源
幻觉控制
```

### 学习地址

| 内容 | 地址 |
|---|---|
| LangChain RAG 教程 | https://python.langchain.com/docs/tutorials/rag/ |
| LlamaIndex 文档 | https://docs.llamaindex.ai/ |
| Chroma 文档 | https://docs.trychroma.com/ |
| mlabonne LLM Course | https://github.com/mlabonne/llm-course |

### 实践任务

做一个：

```txt
个人知识库问答系统
```

功能：

```txt
读取本地 Markdown
基于问题检索相关内容
调用 LLM 回答
返回引用来源
```

### 阶段产出

```txt
RAG 知识库问答 Demo
```

---

## 十一、阶段 9：AI Agent 与工具调用

### 学习目标

让模型能够调用工具、执行任务。

### 学习内容

重点学习：

```txt
Agent 是什么
Tool Calling
Function Calling
Tool Schema
ReAct
Planning
Memory
Observation
Action
工具调用失败处理
```

### 学习地址

| 内容 | 地址 |
|---|---|
| HuggingFace Agents Course | https://huggingface.co/learn/agents-course |
| LangChain Agents | https://python.langchain.com/docs/concepts/agents/ |
| AI Agents From Zero | https://github.com/didilili/ai-agents-from-zero |
| OpenAI Function Calling | https://platform.openai.com/docs/guides/function-calling |

### 实践任务

实现 3 个工具：

```txt
1. search_knowledge_base：搜索知识库
2. summarize_article：总结文章
3. generate_learning_plan：生成学习计划
```

### 阶段产出

```txt
Python 工具调用 Agent
```

---

## 十二、阶段 10：LangGraph Agent 工作流

### 学习目标

用状态机方式构建更稳定的 Agent。

### 学习内容

重点学习：

```txt
LangGraph
State
Node
Edge
Conditional Edge
Memory
Human-in-the-loop
多步骤任务流
```

### 学习地址

| 内容 | 地址 |
|---|---|
| LangGraph 文档 | https://langchain-ai.github.io/langgraph/ |
| LangGraph Tutorials | https://langchain-ai.github.io/langgraph/tutorials/ |
| LangChain Academy | https://academy.langchain.com/ |

### 实践任务

做一个：

```txt
AI 学习规划 Agent
```

流程：

```txt
用户输入目标
↓
分析目标
↓
检索知识库
↓
生成学习阶段
↓
生成周计划
↓
输出结果
```

### 阶段产出

```txt
LangGraph 学习规划 Agent
```

---

## 十三、阶段 11：FastAPI 工程化

### 学习目标

把 Python Agent 封装成后端服务。

### 学习内容

重点学习：

```txt
FastAPI
REST API
SSE 流式响应
WebSocket
环境变量
API Key 安全
日志
错误处理
Docker
```

### 学习地址

| 内容 | 地址 |
|---|---|
| FastAPI 文档 | https://fastapi.tiangolo.com/ |
| Docker 文档 | https://docs.docker.com/ |
| Uvicorn | https://www.uvicorn.org/ |
| Pydantic | https://docs.pydantic.dev/ |

### 实践任务

封装接口：

```txt
POST /chat
POST /rag/query
POST /agent/plan
```

### 阶段产出

```txt
AI Agent FastAPI 后端服务
```

---

## 十四、阶段 12：完整作品集项目

### 学习目标

做一个可以展示的完整项目。

### 推荐项目

```txt
AI 学习助手 Agent
```

功能：

```txt
1. 上传或读取 Markdown 知识库
2. 支持 RAG 问答
3. 支持学习路线生成
4. 支持文章总结
5. 支持 Agent 工具调用
6. 提供 FastAPI 接口
7. 可接入前端页面
```

### 项目结构建议

```txt
ai-learning-agent/
├── app/
│   ├── api/
│   ├── agents/
│   ├── rag/
│   ├── tools/
│   ├── prompts/
│   └── main.py
├── data/
│   └── markdown/
├── vector_store/
├── requirements.txt
├── .env.example
└── README.md
```

### 阶段产出

```txt
完整 AI Agent 项目
```

包括：

```txt
GitHub README
项目架构图
接口文档
演示截图
技术复盘
```

---

## 十五、推荐 16 周学习节奏

| 周次 | 主题 | 产出 |
|---|---|---|
| 第 1 周 | Python 基础语法 | Python 基础练习 |
| 第 2 周 | Python 文件、JSON、HTTP | 网页抓取脚本 |
| 第 3 周 | Python 工程化 | CLI 小工具 |
| 第 4 周 | AI / LLM 基础 | LLM 概念笔记 |
| 第 5 周 | LLM API 调用 | Python Chat Demo |
| 第 6 周 | 流式输出与多轮对话 | Streaming Chat CLI |
| 第 7 周 | Prompt 工程 | Prompt 模板库 |
| 第 8 周 | Embedding | 向量检索 Demo |
| 第 9 周 | RAG 基础 | Markdown RAG Demo |
| 第 10 周 | RAG 优化 | 带引用来源的问答系统 |
| 第 11 周 | Function Calling | 工具调用 Agent |
| 第 12 周 | ReAct / Agent 基础 | 单 Agent Demo |
| 第 13 周 | LangGraph | 状态机 Agent |
| 第 14 周 | FastAPI | Agent API 服务 |
| 第 15 周 | 前后端联调 / 部署 | 可访问 Demo |
| 第 16 周 | 作品集整理 | README + 项目复盘 |

---

## 十六、后续进阶：模型微调学习路线

完成前面 16 周主线后，如果希望进一步具备模型微调能力，可以继续学习模型微调。

注意：模型微调不是零基础阶段的第一目标。更推荐的顺序是：

```txt
先会用模型
再会做 RAG
再会做 Agent
最后再做轻量微调
```

模型微调适合解决这些问题：

```txt
1. 输出风格要求非常固定
2. 特定领域任务非常稳定
3. Prompt 很难约束输出格式
4. 想用小模型替代大模型降低成本
5. 想增强模型对某类工具调用的稳定性
```

---

## 十七、微调阶段 1：PyTorch 基础

### 学习目标

理解模型训练的基本流程，能看懂基础训练代码。

### 学习内容

```txt
Tensor
Dataset
DataLoader
nn.Module
loss
optimizer
训练循环
反向传播
GPU / CUDA
模型保存和加载
```

### 学习地址

| 内容 | 地址 |
|---|---|
| PyTorch 官方教程 | https://pytorch.org/tutorials/ |
| 动手学深度学习 | https://zh.d2l.ai/ |
| 李沐 PyTorch 课程 | B 站搜索：李沐 PyTorch |

### 实践任务

1. 用 PyTorch 训练一个简单分类模型
2. 写一个 Dataset / DataLoader 示例
3. 跑通一次 GPU 训练流程
4. 保存并加载模型权重

### 阶段产出

```txt
PyTorch 基础训练 Demo
```

---

## 十八、微调阶段 2：Transformer 与 HuggingFace

### 学习目标

掌握 HuggingFace 生态，理解模型、Tokenizer、数据集和 Trainer。

### 学习内容

```txt
Tokenizer
Transformer
Attention 基础
AutoTokenizer
AutoModel
AutoModelForCausalLM
Datasets
Trainer
Model Hub
模型加载与推理
```

### 学习地址

| 内容 | 地址 |
|---|---|
| HuggingFace NLP Course | https://huggingface.co/learn/nlp-course |
| Transformers 文档 | https://huggingface.co/docs/transformers |
| Datasets 文档 | https://huggingface.co/docs/datasets |

### 实践任务

1. 加载一个开源小模型
2. 加载对应 Tokenizer
3. 完成一次文本生成推理
4. 使用 HuggingFace Datasets 加载数据
5. 使用 Trainer 跑一个小型训练示例

### 阶段产出

```txt
HuggingFace 模型加载与训练 Demo
```

---

## 十九、微调阶段 3：SFT 指令微调

### 学习目标

理解监督微调 SFT，让模型更好地遵循指令。

### 学习内容

```txt
SFT 是什么
Instruction Tuning
Alpaca 数据格式
ShareGPT 数据格式
ChatML 数据格式
训练集 / 验证集
数据清洗
样本质量控制
```

### 学习地址

| 内容 | 地址 |
|---|---|
| LLaMA-Factory | https://github.com/hiyouga/LLaMA-Factory |
| HuggingFace TRL | https://huggingface.co/docs/trl |
| Axolotl | https://github.com/OpenAccess-AI-Collective/axolotl |

### 实践任务

1. 准备 50 到 200 条指令数据
2. 转换为 Alpaca 或 ShareGPT 格式
3. 使用 LLaMA-Factory 跑通一次 SFT
4. 对比微调前后的回答变化

### 阶段产出

```txt
小模型 SFT 指令微调 Demo
```

---

## 二十、微调阶段 4：LoRA / QLoRA

### 学习目标

掌握低成本微调方式，能用有限显存完成小模型微调。

### 学习内容

```txt
LoRA 原理
QLoRA 原理
PEFT
bitsandbytes
4bit / 8bit 量化
显存优化
合并权重
微调后推理测试
```

### 学习地址

| 内容 | 地址 |
|---|---|
| PEFT 文档 | https://huggingface.co/docs/peft |
| bitsandbytes | https://github.com/bitsandbytes-foundation/bitsandbytes |
| Unsloth | https://github.com/unslothai/unsloth |
| LLaMA-Factory | https://github.com/hiyouga/LLaMA-Factory |

### 实践任务

1. 选择一个 1.5B / 3B / 7B 小模型
2. 准备一个领域数据集
3. 用 LoRA 或 QLoRA 完成微调
4. 合并或加载 Adapter
5. 对比微调前后效果

### 推荐模型

```txt
Qwen2.5-1.5B / 3B / 7B
Llama-3.1-8B
DeepSeek-R1-Distill-Qwen
InternLM
ChatGLM
```

### 阶段产出

```txt
LoRA / QLoRA 微调模型 Demo
```

---

## 二十一、微调阶段 5：评估、部署与推理优化

### 学习目标

让微调模型可以被真实使用，而不是只停留在训练脚本里。

### 学习内容

```txt
评估集构建
准确率
幻觉率
人工评估
模型对比
vLLM
Ollama
llama.cpp
ModelScope
HuggingFace Spaces
推理性能优化
```

### 学习地址

| 内容 | 地址 |
|---|---|
| vLLM | https://github.com/vllm-project/vllm |
| Ollama | https://ollama.com/ |
| llama.cpp | https://github.com/ggerganov/llama.cpp |
| ModelScope | https://modelscope.cn/ |
| HuggingFace Spaces | https://huggingface.co/spaces |

### 实践任务

1. 构建一个小型评估集
2. 对比原模型和微调模型效果
3. 使用 vLLM 或 Ollama 部署模型
4. 封装推理 API
5. 写一篇微调实验报告

### 阶段产出

```txt
可调用的微调模型服务 + 微调实验报告
```

---

## 二十二、微调阶段 6：推荐微调项目

### 项目 1：客服问答微调

目标：让模型按照固定客服话术回答。

```txt
数据：客服问答对
模型：Qwen2.5-1.5B / 3B
方法：LoRA / QLoRA
产出：客服问答微调模型
```

### 项目 2：领域分类微调

目标：让模型完成稳定分类任务。

```txt
数据：文本 + 分类标签
模型：Qwen / Llama 小模型
方法：SFT 或 LoRA
产出：领域分类模型
```

### 项目 3：Function Calling 微调

目标：让模型更稳定地选择工具。

```txt
数据：用户问题 + 工具调用 JSON
模型：支持工具调用的小模型
方法：SFT
产出：工具调用微调模型
```

### 项目 4：企业知识问答风格微调

目标：让模型回答风格更符合企业内部规范。

```txt
数据：标准问答样例
模型：Qwen / InternLM
方法：LoRA
产出：领域问答模型
```

---

## 二十三、推荐 8 周模型微调进阶计划

| 周次 | 主题 | 产出 |
|---|---|---|
| 第 1 周 | PyTorch 基础 | 基础训练 Demo |
| 第 2 周 | HuggingFace Transformers | 模型加载与推理 Demo |
| 第 3 周 | 数据格式与 SFT | 指令数据集 |
| 第 4 周 | LLaMA-Factory SFT | SFT 微调 Demo |
| 第 5 周 | LoRA / QLoRA | 低成本微调 Demo |
| 第 6 周 | Unsloth / PEFT 优化 | 显存优化微调 Demo |
| 第 7 周 | 模型评估 | 微调对比报告 |
| 第 8 周 | 模型部署 | 可调用模型服务 |

---

## 二十四、最终路线总结

零基础学习 AI 大模型，Python 主线建议是：

```txt
Python 基础
↓
Python 工程化
↓
LLM 基础
↓
LLM API
↓
Prompt 工程
↓
Embedding
↓
RAG
↓
Agent
↓
LangGraph
↓
FastAPI
↓
完整项目
↓
模型微调进阶
```

这条路线的重点不是一开始训练模型，而是先完成：

```txt
能够使用 Python 构建真实可用的 AI 应用和 Agent 系统。
```

完成应用开发、RAG 和 Agent 后，再进入模型微调，会更稳。

推荐顺序是：

```txt
AI 应用开发 → RAG → Agent → LoRA / QLoRA 微调 → 模型部署
```
