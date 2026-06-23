// 知识库页面的静态配置数据。文章数据由 src/utils/knowledgeLoader.js 自动从 Markdown Front Matter 生成。
export const knowledgeStats = [
  { label: '自动收录', value: 'MD', description: '新增 Markdown 后自动生成文章入口' },
  { label: '知识分类', value: 'Auto', description: '根据文章 Front Matter 自动归类' },
  { label: '学习阶段', value: '6', description: '从基础认知到作品集输出' },
  { label: '专题路线', value: '4', description: '围绕可复用主题持续扩展' },
]

export const learningRoadmap = [
  {
    step: '01',
    title: 'AI 基础认知',
    level: '入门',
    count: '3 篇计划',
    description: '建立大模型、Token、上下文窗口、模型能力边界等基础概念。',
  },
  {
    step: '02',
    title: 'Prompt 工程',
    level: '入门',
    count: '5 篇计划',
    description: '掌握角色设定、结构化输出、Few-shot、任务拆解与提示词安全。',
  },
  {
    step: '03',
    title: 'RAG 知识库',
    level: '进阶',
    count: '6 篇计划',
    description: '理解文档切分、Embedding、向量检索、重排序与知识库问答链路。',
  },
  {
    step: '04',
    title: 'AI Agent',
    level: '进阶',
    count: '8 篇计划',
    description: '学习工具调用、Memory、Planning、多 Agent 协作和 Agent 工作流设计。',
  },
  {
    step: '05',
    title: '工程化落地',
    level: '实战',
    count: '5 篇计划',
    description: '沉淀前端交互、后端接口、流式响应、日志观测和部署实践。',
  },
  {
    step: '06',
    title: '面试与作品集',
    level: '求职',
    count: '4 篇计划',
    description: '把项目整理成可演示、可讲述、可写进简历的作品集资产。',
  },
]

export const featuredTopics = [
  {
    title: '前端转 AI Agent',
    subtitle: '从已有前端能力切入 Agent 应用开发',
    articleCount: '持续沉淀',
    accent: 'cyan',
  },
  {
    title: 'RAG 从 0 到 1',
    subtitle: '围绕文档解析、向量检索和问答链路建立知识库能力',
    articleCount: '规划中',
    accent: 'violet',
  },
  {
    title: 'Agent 面试准备',
    subtitle: '把技术点整理成能在面试中讲清楚的项目故事',
    articleCount: '规划中',
    accent: 'amber',
  },
  {
    title: 'AI 工具链建设',
    subtitle: '沉淀模型、工具、工作流和个人效率系统',
    articleCount: '规划中',
    accent: 'green',
  },
]

export const knowledgeWorkflow = [
  { title: '收集', description: '保存高质量文章、项目和工具入口。' },
  { title: '分类', description: '按主题、难度、用途建立知识索引。' },
  { title: '摘要', description: '提炼核心结论，减少重复阅读成本。' },
  { title: '实践', description: '把知识转成 Demo、组件或项目能力。' },
  { title: '复盘', description: '补充踩坑记录、面试表达和下一步计划。' },
]
