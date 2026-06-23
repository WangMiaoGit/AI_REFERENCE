# 知识库模块使用与维护说明

本文档记录「知识库」模块的使用方式，以及后续如何通过 Markdown 文档配置自动维护文章列表、详情路由和分类。

## 一、当前实现方式

知识库已经升级为：

```txt
Markdown Front Matter + learn 二级目录分类驱动
```

后续新增知识库内容时，不需要手动维护文章数组，也不需要手动 import Markdown。

只需要：

```txt
1. 在 src/assets/learn/ 下选择或新建二级分类文件夹
2. 在分类文件夹中新增 .md 文件
3. 在 Markdown 顶部填写 Front Matter 元信息
4. 页面会自动生成文章卡片、分类筛选和详情页
```

## 二、知识库入口

知识库首页：

```txt
#/knowledge
```

文章详情页：

```txt
#/knowledge/:id
```

示例：

```txt
#/knowledge/frontend-to-ai-agent-12-week-plan
```

## 三、当前目录结构

```txt
src/
├── assets/
│   └── learn/
│       ├── common/
│       │   ├── 2026年前端开发工程师转型AI-Agent开发工程师全指南.md
│       │   └── ai-agent-development-learning-roadmap.md
│       │
│       └── ai-route/
│           └── frontend-to-ai-agent-12-week-plan.md
│
├── config/
│   └── knowledge.js
│
├── utils/
│   └── knowledgeLoader.js
│
├── pages/
│   ├── KnowledgePage/
│   │   └── index.vue
│   │
│   └── KnowledgeDetailPage/
│       └── index.vue
│
└── router/
    └── index.js
```

## 四、分类规则

知识库分类现在由 `src/assets/learn/` 下的二级文件夹决定。

例如：

```txt
src/assets/learn/common/xxx.md      → 分类：common
src/assets/learn/ai-route/xxx.md    → 分类：AI 路线
```

分类映射维护在：

```txt
src/utils/knowledgeLoader.js
```

当前映射：

```js
const folderCategoryMap = {
  common: 'common',
  'ai-route': 'AI 路线',
}
```

如果后续新增目录，例如：

```txt
src/assets/learn/rag/
```

建议同步增加映射：

```js
const folderCategoryMap = {
  common: 'common',
  'ai-route': 'AI 路线',
  rag: 'RAG',
}
```

## 五、文件职责说明

| 文件 | 职责 |
|---|---|
| `src/assets/learn/*/*.md` | 知识库文章正文和文章元信息 |
| `src/assets/learn/二级文件夹` | 知识库分类来源 |
| `src/utils/knowledgeLoader.js` | 自动扫描 Markdown，解析 Front Matter，并根据二级目录生成分类 |
| `src/config/knowledge.js` | 维护学习路线、专题、流程等页面固定配置 |
| `src/pages/KnowledgePage/index.vue` | 知识库首页，展示文章列表、分类和专题 |
| `src/pages/KnowledgeDetailPage/index.vue` | 文章详情页，根据 `id` 渲染 Markdown 内容 |
| `src/router/index.js` | 提供 `/knowledge` 和 `/knowledge/:id` 路由 |

## 六、新增文章的标准流程

### 第一步：选择分类文件夹

如果是通用学习文章，放到：

```txt
src/assets/learn/common/
```

如果是 AI 学习路线文章，放到：

```txt
src/assets/learn/ai-route/
```

如果是新主题，可以新建二级文件夹，例如：

```txt
src/assets/learn/rag/
src/assets/learn/prompt/
src/assets/learn/project/
```

### 第二步：新增 Markdown 文件

例如新增一篇 RAG 文章：

```txt
src/assets/learn/rag/rag-basic.md
```

推荐文件名使用英文、数字和短横线。

### 第三步：填写 Front Matter

每篇 Markdown 顶部建议添加：

```md
---
id: rag-basic
title: RAG 基础入门
category: RAG
level: 入门
source: 自整理
date: 2026-06-16
readTime: 10 min
description: 介绍 RAG 的核心概念、基础流程和实践步骤。
tags:
  - RAG
  - Embedding
  - 向量检索
---

# RAG 基础入门

这里开始写正文内容。
```

注意：

```txt
页面实际分类优先使用二级文件夹，而不是 Front Matter 中的 category。
```

也就是说：

```txt
src/assets/learn/rag/rag-basic.md
```

最终会归到 `rag` 文件夹映射出来的分类。

## 七、Front Matter 字段说明

| 字段 | 必填 | 说明 | 示例 |
|---|---|---|---|
| `id` | 推荐必填 | 文章唯一标识，也是详情页路由参数 | `rag-basic` |
| `title` | 推荐必填 | 文章标题 | `RAG 基础入门` |
| `category` | 可选 | 文章原始分类信息，实际分类由文件夹决定 | `RAG` |
| `level` | 可选 | 难度或阶段 | `入门` / `进阶` / `实战` |
| `source` | 可选 | 内容来源 | `技术站` / `GitHub` / `自整理` |
| `date` | 可选 | 整理或发布时间 | `2026-06-16` |
| `readTime` | 可选 | 预估阅读时间 | `8 min` |
| `description` | 可选 | 文章摘要 | `介绍 RAG 核心流程` |
| `tags` | 可选 | 标签数组 | `RAG`、`Embedding` |

## 八、路由规则

项目中只维护一个动态详情路由：

```js
{
  path: '/knowledge/:id',
  name: 'KnowledgeDetail',
  component: () => import('../pages/KnowledgeDetailPage/index.vue'),
}
```

每篇 Markdown 不需要单独配置路由。

文章详情页会根据 URL 中的 `id` 自动查找文章：

```txt
#/knowledge/frontend-to-ai-agent-12-week-plan
```

对应 Markdown 中：

```md
id: frontend-to-ai-agent-12-week-plan
```

## 九、自动加载原理

核心逻辑位于：

```txt
src/utils/knowledgeLoader.js
```

它使用 Vite 的：

```js
import.meta.glob()
```

自动扫描：

```txt
src/assets/learn/**/*.md
```

并通过：

```js
?raw
```

把 Markdown 作为字符串读取，再解析顶部的 Front Matter。

最终生成：

```js
knowledgeArticles
knowledgeCategories
getKnowledgeArticleById
```

供页面直接使用。

## 十、Markdown 编写建议

当前详情页内置轻量 Markdown 渲染逻辑，支持：

- 一级标题、二级标题、三级标题
- 段落
- 无序列表
- 引用
- 表格
- 行内代码
- 代码块
- 链接
- 加粗
- 分割线

推荐写法：

```md
# 一级标题

## 二级标题

### 三级标题

正文段落。

- 列表项一
- 列表项二

> 引用内容

**加粗内容**

`行内代码`

| 名称 | 说明 |
|---|---|
| RAG | 检索增强生成 |
```

## 十一、当前已有分类与文章

| 分类目录 | 展示分类 | 文章 |
|---|---|---|
| `common` | common | `2026年前端开发工程师转型AI-Agent开发工程师全指南.md` |
| `common` | common | `ai-agent-development-learning-roadmap.md` |
| `ai-route` | AI 路线 | `frontend-to-ai-agent-12-week-plan.md` |

## 十二、推荐维护规范

1. 分类必须使用 `learn` 下的二级文件夹管理
2. `id` 使用英文、数字和短横线
3. 每篇文章必须有清晰的 `title`
4. `tags` 控制在 3 到 5 个
5. 新增分类目录后，建议同步维护 `folderCategoryMap`
6. 不要在页面组件里手动写文章数据
7. 新增文章后执行构建检查

## 十三、检查命令

本地开发：

```bash
npm run dev
```

构建验证：

```bash
npm run build
```

## 十四、后续可扩展方向

1. 搜索文章标题、摘要和标签
2. 自动生成右侧文章目录 TOC
3. 上一篇 / 下一篇
4. 阅读进度
5. 标签筛选
6. 使用 `markdown-it` 增强 Markdown 渲染
7. 代码高亮
8. 按目录生成 VitePress 风格侧边栏
