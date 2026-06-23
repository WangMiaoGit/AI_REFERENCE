// 网站导航配置：菜单、模型、AI 应用、AI 使用、个人收藏都在这里维护。
// 新增条目时，按现有对象格式追加即可；页面会自动渲染。

export const sidebarGroups = [
  {
    title: 'AI 模型',
    items: [
      { name: '热门模型', anchor: '#models', icon: '✦' },
      { name: '国内模型', anchor: '#china-models', icon: '中' },
      { name: '海外模型', anchor: '#global-models', icon: '🌐' },
      { name: '开源模型', anchor: '#open-models', icon: 'OS' }
    ]
  },
  {
    title: 'AI 应用',
    items: [
      { name: 'AI 搜索', anchor: '#ai-search', icon: '⌕' },
      { name: 'AI 写作', anchor: '#ai-writing', icon: '✍' },
      { name: 'AI 绘画', anchor: '#ai-image', icon: '▧' },
      { name: 'AI 视频', anchor: '#ai-video', icon: '▶' },
      { name: 'AI 编程', anchor: '#ai-code', icon: '</>' }
    ]
  },
  {
    title: 'AI 使用',
    items: [
      { name: '飞机', anchor: '#ai-access', icon: '✈' },
      { name: '中转', anchor: '#ai-relay', icon: '↔' },
      { name: '白嫖', anchor: '#ai-free', icon: '0' },
      { name: 'GitHub 热点', anchor: '#github-trending', icon: 'GH' },
      { name: 'Skill', anchor: '#ai-skill', icon: 'SK' }
    ]
  },
  {
    title: '个人收藏',
    items: [
      { name: '工具网站', anchor: '#tool-bookmarks', icon: '★' },
      { name: '效率工具', anchor: '#productivity', icon: '⚙' },
      { name: '设计资源', anchor: '#design-tools', icon: '◈' },
      { name: '持续学习', anchor: '#continuous-learning', icon: '📚' }
    ]
  }
]

export const modelCategories = [
  {
    id: 'models',
    eyebrow: '模型精选',
    title: '热门模型',
    description: '优先放海外主流模型：ChatGPT、Claude、Gemini、Grok、NVIDIA Build 在前，然后接国内高频入口。',
    models: [
      {
        name: 'ChatGPT',
        maker: 'OpenAI',
        region: '海外',
        type: '官网入口',
        url: 'https://chatgpt.com',
        summary: 'OpenAI 旗舰入口，适合写作、编程、学习、分析、多模态和 Agent 任务。',
        tags: ['OpenAI', '多模态', 'Agent']
      },
      {
        name: 'Claude',
        maker: 'Anthropic',
        region: '海外',
        type: '官网入口',
        url: 'https://claude.ai',
        summary: '擅长长上下文、代码理解、文档写作与严谨推理。',
        tags: ['Anthropic', '长上下文', '代码']
      },
      {
        name: 'Gemini',
        maker: 'Google',
        region: '海外',
        type: '官网入口',
        url: 'https://gemini.google.com',
        summary: 'Google 的多模态模型入口，适合搜索增强、图片理解与办公场景。',
        tags: ['Google', '多模态', '搜索']
      },
      {
        name: 'Grok',
        maker: 'xAI',
        region: '海外',
        type: '官网入口',
        url: 'https://grok.com',
        summary: '强调实时信息与社交内容理解，适合热点追踪和轻量研究。',
        tags: ['xAI', '实时', 'X']
      },      {
        name: 'NVIDIA Build',
        maker: 'NVIDIA',
        region: '海外',
        type: '模型平台',
        url: 'https://build.nvidia.com/',
        summary: 'NVIDIA 官方 AI 模型与推理服务平台，适合体验和集成主流开源/商业模型。',
        tags: ['NVIDIA', '模型平台', '推理']
      },
      {
        name: 'DeepSeek',
        maker: 'DeepSeek',
        region: '国内',
        type: '官网入口',
        url: 'https://chat.deepseek.com',
        summary: '高性价比中文推理与代码模型，适合研发、学习、分析和内容生产。',
        tags: ['R1', '代码', '推理']
      },
      {
        name: '通义千问',
        maker: '阿里云',
        region: '国内',
        type: '官网入口',
        url: 'https://tongyi.aliyun.com',
        summary: '阿里通义模型入口，中文办公、写作、问答和企业生态覆盖较完整。',
        tags: ['阿里', '中文', '办公']
      },
      {
        name: '腾讯元宝',
        maker: '腾讯',
        region: '国内',
        type: '官网入口',
        url: 'https://yuanbao.tencent.com',
        summary: '腾讯 AI 助手入口，适合微信生态、中文内容理解、搜索总结和日常问答。',
        tags: ['腾讯', '微信生态', '搜索']
      },
      {
        name: '智谱清言 GLM',
        maker: '智谱 AI',
        region: '国内',
        type: '官网入口',
        url: 'https://chatglm.cn',
        summary: '智谱 GLM 系列入口，覆盖问答、写作、代码、智能体和多模态能力。',
        tags: ['GLM', '智能体', '中文']
      },
      {
        name: 'MiniMax 海螺 AI',
        maker: 'MiniMax',
        region: '国内',
        type: '官网入口',
        url: 'https://hailuoai.com',
        summary: 'MiniMax 旗下 AI 助手，覆盖对话、长文本、语音和视频创作场景。',
        tags: ['MiniMax', '海螺', '多模态']
      }
    ]
  },  {
    id: 'china-models',
    eyebrow: '国产模型',
    title: '国内模型',
    description: '收录火山、智谱、MiniMax、豆包、Kimi、阿里、腾讯、百度等国内主流 AI 入口。',
    models: [
      {
        name: '豆包',
        maker: '字节跳动',
        region: '国内',
        type: '日常助手',
        url: 'https://www.doubao.com',
        summary: '字节跳动 AI 助手，适合日常问答、写作、图片理解、学习和移动端高频使用。',
        tags: ['字节', '轻量', '写作']
      },
      {
        name: '火山方舟',
        maker: '火山引擎',
        region: '国内',
        type: '模型平台',
        url: 'https://www.volcengine.com/product/ark',
        summary: '字节火山引擎的大模型服务平台，适合企业接入、模型调用和应用开发。',
        tags: ['火山', '模型平台', '企业']
      },
      {
        name: '智谱清言',
        maker: '智谱 AI',
        region: '国内',
        type: '通用助手',
        url: 'https://chatglm.cn',
        summary: 'GLM 模型官方入口，适合中文问答、写作、代码、多模态和智能体。',
        tags: ['智谱', 'GLM', 'Agent']
      },
      {
        name: 'MiniMax 海螺 AI',
        maker: 'MiniMax',
        region: '国内',
        type: '多模态助手',
        url: 'https://hailuoai.com',
        summary: 'MiniMax 面向 C 端的 AI 产品，适合文本、语音、角色和视频生成。',
        tags: ['MiniMax', '语音', '视频']
      },
      {
        name: 'Kimi',
        maker: '月之暗面',
        region: '国内',
        type: '长文档',
        url: 'https://kimi.moonshot.cn',
        summary: '长文阅读、文档总结、网页解析和中文知识问答体验优秀。',
        tags: ['长上下文', '阅读', '中文']
      },
      {
        name: '通义千问',
        maker: '阿里云',
        region: '国内',
        type: '通用办公',
        url: 'https://tongyi.aliyun.com',
        summary: '阿里通义入口，中文办公与企业应用生态丰富。',
        tags: ['阿里', '办公', '企业']
      },
      {
        name: '腾讯元宝',
        maker: '腾讯',
        region: '国内',
        type: '通用助手',
        url: 'https://yuanbao.tencent.com',
        summary: '连接微信生态，适合中文内容理解、总结、搜索和日常问答。',
        tags: ['腾讯', '微信生态', '搜索']
      },
      {
        name: '文心一言',
        maker: '百度',
        region: '国内',
        type: '搜索/问答',
        url: 'https://yiyan.baidu.com',
        summary: '百度文心模型入口，适合中文问答、内容创作和搜索增强场景。',
        tags: ['百度', '文心', '搜索']
      },
      {
        name: '讯飞星火',
        maker: '科大讯飞',
        region: '国内',
        type: '办公/教育',
        url: 'https://xinghuo.xfyun.cn',
        summary: '适合教育、办公、语音和中文知识问答场景。',
        tags: ['讯飞', '语音', '教育']
      },
      {
        name: '商量 SenseChat',
        maker: '商汤科技',
        region: '国内',
        type: '通用助手',
        url: 'https://chat.sensetime.com',
        summary: '商汤日日新体系下的对话入口，覆盖多模态和行业应用。',
        tags: ['商汤', '多模态', '行业']
      }
    ]
  },
  {
    id: 'global-models',
    eyebrow: '海外模型',
    title: '海外模型',
    description: '海外模型优先放 OpenAI、Anthropic、Google 三大厂入口，并加入 Grok。',
    models: [
      {
        name: 'ChatGPT',
        maker: 'OpenAI',
        region: '海外',
        type: '通用对话',
        url: 'https://chatgpt.com',
        summary: 'OpenAI 旗舰入口，适合写作、编程、学习、分析、多模态和 Agent 任务。',
        tags: ['OpenAI', '多模态', 'Agent']
      },
      {
        name: 'Claude',
        maker: 'Anthropic',
        region: '海外',
        type: '长文推理',
        url: 'https://claude.ai',
        summary: '擅长长上下文、代码理解、文档写作与严谨推理。',
        tags: ['Anthropic', '长上下文', '代码']
      },
      {
        name: 'Gemini',
        maker: 'Google',
        region: '海外',
        type: '多模态',
        url: 'https://gemini.google.com',
        summary: 'Google 的多模态模型入口，适合搜索增强、图片理解与办公场景。',
        tags: ['Google', '多模态', '搜索']
      },
      {
        name: 'Grok',
        maker: 'xAI',
        region: '海外',
        type: '实时信息',
        url: 'https://grok.com',
        summary: '强调实时信息与社交内容理解，适合热点追踪和轻量研究。',
        tags: ['xAI', '实时', 'X']
      }
    ]
  },
  {
    id: 'open-models',
    eyebrow: '开源模型',
    title: '开源模型',
    description: '适合本地部署、二次开发、模型评测和私有化应用。',
    models: [
      {
        name: 'Llama',
        maker: 'Meta',
        region: '开源',
        type: '基础模型',
        url: 'https://www.llama.com',
        summary: 'Meta 开源模型系列，生态成熟，适合本地部署和微调。',
        tags: ['开源', '本地部署', '生态']
      },
      {
        name: 'Qwen',
        maker: '阿里通义',
        region: '开源',
        type: '中文/多模态',
        url: 'https://github.com/QwenLM/Qwen',
        summary: '通义千问开源系列，中文、多模态和代码模型覆盖丰富。',
        tags: ['中文', '开源', '多模态']
      },
      {
        name: 'DeepSeek Open Models',
        maker: 'DeepSeek',
        region: '开源',
        type: '官网入口',
        url: 'https://github.com/deepseek-ai',
        summary: '包含推理和代码方向模型，适合研究、部署与工程实验。',
        tags: ['推理', '代码', '开源']
      },
      {
        name: 'GLM 开源模型',
        maker: '智谱 AI',
        region: '开源',
        type: '中文/推理',
        url: 'https://github.com/THUDM',
        summary: '智谱/清华系开源模型项目，覆盖对话、推理和多模态方向。',
        tags: ['GLM', '中文', '开源']
      }
    ]
  }
]

export const toolCategories = [
  {
    id: 'ai-search',
    title: 'AI 搜索',
    description: '收录 AI 导航站常见高频搜索工具，适合研究、资料检索、网页总结和引用追踪。',
    sites: [
      { name: 'Perplexity', url: 'https://www.perplexity.ai', note: '答案引用清晰的 AI 搜索引擎，海外使用频率很高。', tags: ['海外', '引用'] },
      { name: '秘塔 AI 搜索', url: 'https://metaso.cn', note: '中文 AI 搜索、研报、脑图、学术和网页总结。', tags: ['国内', '中文'] },
      { name: '天工 AI 搜索', url: 'https://search.tiangong.cn', note: '中文 AI 搜索入口，适合资讯、知识问答和资料整理。', tags: ['国内', '搜索'] },
      { name: 'Phind', url: 'https://www.phind.com', note: '面向开发者的 AI 搜索和技术问答工具。', tags: ['编程', '搜索'] },
      { name: 'Consensus', url: 'https://consensus.app', note: '面向论文和研究问题的 AI 学术搜索。', tags: ['学术', '论文'] },
      { name: 'Kimi', url: 'https://kimi.moonshot.cn', note: '长文阅读、网页总结与中文问答高频入口。', tags: ['长文档', '阅读'] },
      { name: 'Tabbit', url: 'https://tabbit.ai', note: 'AI 搜索与资料整理工具，适合作为搜索类入口补充。', tags: ['AI 搜索', '资料'] }
    ]
  },
  {
    id: 'ai-writing',
    title: 'AI 写作',
    description: '收录文案、笔记、改写、翻译、PPT 和内容策划类高频工具。',
    sites: [
      { name: 'Notion AI', url: 'https://www.notion.so/product/ai', note: '知识库与写作工作流结合，适合笔记和项目文档。', tags: ['笔记', '办公'] },
      { name: '通义效率', url: 'https://tongyi.aliyun.com', note: '中文办公、写作、文档处理和内容生成。', tags: ['国内', '办公'] },
      { name: 'Gamma', url: 'https://gamma.app', note: '高频 AI PPT/网页文档生成工具，适合快速做展示稿。', tags: ['PPT', '展示'] },
      { name: 'Tome', url: 'https://tome.app', note: 'AI 演示文稿和故事化内容生成工具。', tags: ['PPT', '叙事'] },
      { name: 'Grammarly', url: 'https://www.grammarly.com', note: '英文写作润色、语法检查和邮件优化。', tags: ['英文', '润色'] },
      { name: 'DeepL Write', url: 'https://www.deepl.com/write', note: '英文改写、润色和翻译辅助。', tags: ['翻译', '润色'] }
    ]
  },
  {
    id: 'ai-image',
    title: 'AI 绘画',
    description: '收录 AI 导航站常见的图片生成、设计创意、模型社区和电商素材工具。',
    sites: [
      { name: 'Midjourney', url: 'https://www.midjourney.com', note: '高质量图像生成与视觉创意代表工具。', tags: ['海外', '高质量'] },
      { name: '即梦 AI', url: 'https://jimeng.jianying.com', note: '中文友好的图片与视频创作工具，适合短视频素材。', tags: ['国内', '图像'] },
      { name: 'LiblibAI', url: 'https://www.liblib.art', note: '模型、工作流、图片创作和中文社区。', tags: ['国内', '社区'] },
      { name: 'Stable Diffusion WebUI', url: 'https://github.com/AUTOMATIC1111/stable-diffusion-webui', note: '经典开源 AI 绘画 WebUI，本地部署和插件生态丰富。', tags: ['开源', '本地'] },
      { name: 'Leonardo AI', url: 'https://leonardo.ai', note: '图片生成、游戏资产、设计素材和创意工作流。', tags: ['海外', '设计'] },
      { name: 'Canva AI', url: 'https://www.canva.com/ai-image-generator', note: '设计平台内置 AI 图片与素材能力，适合轻设计。', tags: ['设计', '模板'] }
    ]
  },
  {
    id: 'ai-video',
    title: 'AI 视频',
    description: '收录视频生成、图生视频、数字人、剪辑和短视频创作高频工具。',
    sites: [
      { name: 'Runway', url: 'https://runwayml.com', note: '视频生成、编辑与创意工作流代表工具。', tags: ['海外', '视频'] },
      { name: 'Pika', url: 'https://pika.art', note: '快速生成短视频与动态镜头。', tags: ['海外', '短片'] },
      { name: '可灵 AI', url: 'https://klingai.kuaishou.com', note: '快手可灵，中文视频生成与图片转视频高频入口。', tags: ['国内', '视频'] },
      { name: '海螺视频', url: 'https://hailuoai.com/video', note: 'MiniMax 旗下视频生成入口，适合图生视频和短片创作。', tags: ['国内', 'MiniMax'] },
      { name: 'HeyGen', url: 'https://www.heygen.com', note: 'AI 数字人、口播视频和多语言配音。', tags: ['数字人', '口播'] },
      { name: '剪映', url: 'https://www.capcut.cn', note: '短视频剪辑工具，集成多种 AI 剪辑与生成能力。', tags: ['剪辑', '国内'] }
    ]
  },
  {
    id: 'ai-code',
    title: 'AI 编程',
    description: '收录你指定的主流 AI 编程工具，覆盖国内外 IDE、CLI、Agent 和代码助手。',
    sites: [
      { name: 'Cursor', url: 'https://cursor.com', note: 'AI 代码编辑器代表工具，适合项目理解、改代码和 Agent 工作流。', tags: ['海外', 'IDE'] },
      { name: 'Claude Code', url: 'https://docs.anthropic.com/en/docs/claude-code/overview', note: 'Anthropic 官方命令行编程助手，适合终端内代码协作。', tags: ['海外', 'CLI'] },
      { name: 'Codex', url: 'https://github.com/openai/codex', note: 'OpenAI Codex CLI，面向终端和仓库级代码任务。', tags: ['OpenAI', 'CLI'] },
      { name: 'Gemini CLI', url: 'https://github.com/google-gemini/gemini-cli', note: 'Google Gemini 命令行编程助手，适合终端内问答和代码任务。', tags: ['Google', 'CLI'] },
      { name: 'Antigravity', url: 'https://antigravity.google/', note: 'Google 推出的 AI 开发环境入口，偏 Agent 化开发体验。', tags: ['Google', 'IDE'] },
      { name: 'OpenCode', url: 'https://opencode.ai', note: '开源 AI 编程 Agent，适合终端、模型切换和自定义工作流。', tags: ['开源', 'Agent'] },
      { name: 'Trae 国际版', url: 'https://www.trae.ai', note: '字节旗下 AI IDE 国际入口，适合海外账号和英文环境。', tags: ['海外', 'IDE'] },
      { name: 'Trae 国内版', url: 'https://www.trae.cn', note: '字节旗下 AI IDE 国内入口，适合中文开发者使用。', tags: ['国内', 'IDE'] },
      { name: 'CodeBuddy 国际版', url: 'https://www.codebuddy.ai', note: 'AI 编程助手国际入口，适合代码生成、问答和项目协作。', tags: ['海外', '代码助手'] },
      { name: 'CodeBuddy 国内版', url: 'https://codebuddy.tencent.com', note: '腾讯 CodeBuddy 国内入口，适合中文代码助手和企业生态。', tags: ['国内', '腾讯'] },
      { name: 'Qoder 国际版', url: 'https://qoder.com', note: 'AI 编程工具国际入口，适合项目级代码理解和生成。', tags: ['海外', 'Agent'] },
      { name: 'Qoder 国内版', url: 'https://qoder.com.cn', note: 'Qoder 国内入口，后续可按实际官网继续校准。', tags: ['国内', 'Agent'] },
      { name: 'Kiro', url: 'https://kiro.dev', note: 'AI IDE / Agent 开发工具，强调规格驱动和工程化开发。', tags: ['IDE', 'Agent'] }
    ]
  }
]

export const aiUsageSections = [
  {
    id: 'ai-access',
    title: '飞机',
    description: '用于记录合法合规的网络访问、远程连接和网络稳定性工具，方便使用海外 AI 服务时做环境检查。',
    sites: [
      { name: '一元机场', url: 'https://xn--cp3a08l.com/dashboard', note: '用户收藏的网络访问服务入口。', tags: ['飞机', '入口'] },
      { name: 'IKUUU', url: 'https://ikuuu.win/auth/login', note: '用户收藏的网络访问服务登录入口。', tags: ['飞机', '登录'] },
      { name: 'DuoDuo', url: 'https://duoduo.uno/buy/1', note: '用户收藏的网络访问服务购买入口。', tags: ['飞机', '购买'] },
      { name: 'Cloudflare WARP', url: 'https://one.one.one.one', note: 'Cloudflare 官方网络安全与连接工具，可用于改善网络解析与连接体验。', tags: ['网络', 'Cloudflare'] },
      { name: 'Tailscale', url: 'https://tailscale.com', note: '基于 WireGuard 的组网工具，适合个人设备间安全访问。', tags: ['组网', '远程'] },
      { name: 'Speedtest', url: 'https://www.speedtest.net', note: '网络测速工具，用于排查延迟、带宽和节点质量。', tags: ['测速', '网络'] }
    ]
  },
  {
    id: 'ai-relay',
    title: '中转',
    description: '模型 API 聚合、中转和统一调用入口，适合开发时管理多模型 Key 与路由。',
    sites: [
      { name: '877AI Solo', url: 'https://solo.877ai.cn/', note: '用户收藏的 AI 中转/API 服务入口。', tags: ['中转', 'API'] },
      { name: 'HelpAIO Transit', url: 'https://www.helpaio.com/transit', note: '用户收藏的 AI 中转服务入口。', tags: ['中转', 'Transit'] },
      { name: 'OpenRouter', url: 'https://openrouter.ai', note: '聚合多家模型 API，适合统一调用不同模型。', tags: ['API', '聚合'] },
      { name: 'LiteLLM', url: 'https://www.litellm.ai', note: '开源多模型代理与网关，适合团队统一模型调用。', tags: ['开源', '网关'] },
      { name: 'New API', url: 'https://github.com/Calcium-Ion/new-api', note: '开源 AI API 管理与转发项目，可用于自建模型中转。', tags: ['开源', '自建'] },
      { name: 'One API', url: 'https://github.com/songquanpeng/one-api', note: '经典开源模型 API 管理与分发项目。', tags: ['开源', 'API'] }
    ]
  },
  {
    id: 'ai-free',
    title: '白嫖',
    description: '整理常见免费额度、免费模型和试用入口，方便低成本体验 AI 能力。',
    sites: [
      { name: 'Coding IAMLE', url: 'https://coding.iamle.com/', note: '用户收藏的白嫖/教程资源入口。', tags: ['白嫖', '资源'] },
      { name: 'Coding Plan', url: 'https://codingplan.org/', note: '用户收藏的白嫖/开发资源入口。', tags: ['白嫖', '开发'] },
      { name: 'VLink NezhaSoft', url: 'https://vlink.cc/nezhasoft', note: '用户收藏的服务入口。', tags: ['白嫖', '入口'] },
      { name: 'CCTest AI', url: 'https://cctest.ai/zh', note: 'AI 相关测试/体验入口。', tags: ['AI', '测试'] },
      { name: '土耳其 Apple ID 教程', url: 'https://weakyon.com/2026/04/25/How-to-Register-a-Turkey-Apple-ID-and-Subscribe-to-ChatGPT-Plus.html', note: '注册土耳其 Apple ID 与订阅 ChatGPT Plus 的教程收藏。', tags: ['教程', '订阅'] },
      { name: 'App Store Price', url: 'https://appstoreprice.org/zh', note: 'App Store 价格区查询工具。', tags: ['价格', 'App Store'] },
      { name: 'AI 比价', url: 'https://aibijia.org/', note: 'AI 服务价格与订阅对比参考。', tags: ['比价', 'AI'] },
      { name: 'Krill AI', url: 'https://www.krill-ai.com/', note: '用户收藏的 AI 工具/服务入口。', tags: ['AI', '工具'] },
      { name: 'Google AI Studio', url: 'https://aistudio.google.com', note: 'Gemini 官方开发入口，常用于免费额度体验与原型测试。', tags: ['Gemini', '免费额度'] },
      { name: 'Hugging Face Spaces', url: 'https://huggingface.co/spaces', note: '大量社区 AI Demo 和开源模型体验入口。', tags: ['开源', 'Demo'] },
      { name: 'OpenRouter Free Models', url: 'https://openrouter.ai/models?max_price=0', note: 'OpenRouter 上的免费模型筛选页。', tags: ['免费模型', 'API'] },
      { name: 'Poe', url: 'https://poe.com', note: '聚合多模型的聊天入口，适合轻量体验不同模型。', tags: ['聚合', '体验'] }
    ]
  },
  {
    id: 'github-trending',
    title: 'GitHub 热点',
    description: '追踪 GitHub 热门项目、AI 开源趋势和开发者社区讨论。',
    sites: [
      { name: 'CC Switch', url: 'https://github.com/farion1231/cc-switch', note: 'Claude Code 配置/模型切换工具，来自 farion1231/cc-switch。', tags: ['GitHub', 'Claude Code'] },
      { name: 'AI Agents From Zero', url: 'https://github.com/didilili/ai-agents-from-zero', note: '从零学习 AI Agent 的 GitHub 项目，适合作为 Agent 入门资料。', tags: ['GitHub', '学习'] },
      { name: 'Ai-Learn', url: 'https://github.com/tangyudi/Ai-Learn', note: 'AI 学习资料仓库，适合系统整理 AI 基础、工具和实践内容。', tags: ['GitHub', '学习'] },
      { name: 'GitHub Trending', url: 'https://github.com/trending', note: 'GitHub 官方趋势榜，发现热门开源项目。', tags: ['GitHub', '趋势'] },
      { name: 'HelloGitHub', url: 'https://hellogithub.com', note: '中文开源项目月刊和热门项目推荐。', tags: ['中文', '开源'] },
      { name: 'Hacker News', url: 'https://news.ycombinator.com', note: '开发者和创业社区热点，AI 项目经常出现。', tags: ['社区', '热点'] },
      { name: 'Papers with Code', url: 'https://paperswithcode.com', note: '论文、代码和模型排行榜，适合追踪 AI 研究进展。', tags: ['论文', '模型'] }
    ]
  },
  {
    id: 'ai-skill',
    title: 'Skill',
    description: '收录提示词、Agent 技能、工作流和 AI 使用方法库。',
    sites: [
      { name: 'Skills.sh', url: 'https://www.skills.sh/', note: 'AI Skill / Agent 技能资源入口，适合发现和管理可复用技能。', tags: ['Skill', 'Agent'] },
      { name: 'OpenAI Cookbook', url: 'https://cookbook.openai.com', note: 'OpenAI 官方示例库，适合学习 API、Agent 和应用实践。', tags: ['OpenAI', '教程'] },
      { name: 'Anthropic Prompt Engineering', url: 'https://docs.anthropic.com/en/docs/build-with-claude/prompt-engineering/overview', note: 'Claude 官方提示词工程文档。', tags: ['Claude', 'Prompt'] },
      { name: 'Prompting Guide', url: 'https://www.promptingguide.ai', note: '系统化提示词工程教程和案例。', tags: ['Prompt', '教程'] },
      { name: 'Awesome ChatGPT Prompts', url: 'https://github.com/f/awesome-chatgpt-prompts', note: '经典提示词集合，适合快速找角色和任务模板。', tags: ['GitHub', 'Prompts'] }
    ]
  }
]
export const bookmarkSections = [
  {
    id: 'tool-bookmarks',
    eyebrow: '工具网站',
    title: '你的个人工具收藏夹',
    description: '不限 AI，收录真正高频、实用、可复用的网站工具。',
    badge: '可持续追加',
    tools: [
      { name: 'AI 工具集', url: 'https://ai-bot.cn/', category: 'AI 导航', note: '国内常用 AI 工具导航站，适合作为补充收录参考。' },
      { name: 'TinyPNG', url: 'https://tinypng.com', category: '图片压缩', note: '压缩 PNG/JPG/WebP，适合发图和网页优化。' },
      { name: 'Remove.bg', url: 'https://www.remove.bg', category: '抠图', note: '快速去除图片背景，适合素材处理。' },
      { name: 'Photopea', url: 'https://www.photopea.com', category: '在线设计', note: '浏览器版类 Photoshop 工具。' },
      { name: 'Convertio', url: 'https://convertio.co', category: '格式转换', note: '文档、图片、音频、视频格式转换。' },
      { name: 'JSON Crack', url: 'https://jsoncrack.com', category: '开发工具', note: '把 JSON 可视化成图结构，适合调试接口。' },
      { name: 'SMS-Activate', url: 'https://sms-activate.org', category: '接码', note: '常见在线接码服务入口，适合注册测试时按需使用。' },
      { name: 'Receive SMS Online', url: 'https://receive-smss.com', category: '接码', note: '公开临时手机号接收短信验证码服务。' },
      { name: 'Temp Mail', url: 'https://temp-mail.org', category: '临时邮箱', note: '快速生成临时邮箱，用于一次性注册和测试。' },
      { name: '10 Minute Mail', url: 'https://10minutemail.com', category: '临时邮箱', note: '10 分钟临时邮箱服务，适合短时验证。' },
      { name: 'WhatIsMyIP', url: 'https://www.whatismyip.com/', category: 'IP/VPN 查询', note: '查看当前公网 IP、位置和网络信息，适合检查 VPN/代理状态。' },
      { name: 'QuickRef', url: 'https://quickref.cn/', category: '速查手册', note: '开发者常用命令、语法、工具和技术文档速查。' },
      { name: 'Excalidraw', url: 'https://excalidraw.com', category: '白板', note: '手绘风流程图、架构图和草图工具。' }
    ]
  },
  {
    id: 'productivity',
    eyebrow: '效率工具',
    title: '效率工具',
    description: '收录提升日常工作效率的工具，适合后续作为个人工作台扩展。',
    badge: '工作流',
    tools: [
      { name: 'Notion', url: 'https://www.notion.so', category: '知识库', note: '笔记、项目管理、资料库和个人知识系统。' },
      { name: '飞书', url: 'https://www.feishu.cn', category: '协作办公', note: '文档、表格、会议和团队协作。' },
      { name: '语雀', url: 'https://www.yuque.com', category: '文档沉淀', note: '中文友好的知识库与团队文档工具。' },
      { name: 'FlowUs', url: 'https://flowus.cn', category: '笔记', note: '块编辑、多维表和个人空间。' }
    ]
  },
  {
    id: 'design-tools',
    eyebrow: '设计资源',
    title: '设计资源',
    description: '收录设计、配色、图标、字体和灵感资源。',
    badge: '创意素材',
    tools: [
      { name: 'Google Stitch', url: 'https://stitch.withgoogle.com/', category: 'AI UI 设计', note: 'Google 推出的 AI 界面生成与设计原型工具。' },
      { name: 'Figma', url: 'https://www.figma.com', category: 'UI 设计', note: '在线协作 UI 设计与原型工具。' },
      { name: 'Iconify', url: 'https://icon-sets.iconify.design', category: '图标库', note: '聚合大量开源图标集，适合前端项目。' },
      { name: 'Coolors', url: 'https://coolors.co', category: '配色', note: '快速生成、收藏和导出配色方案。' },
      { name: 'Pexels', url: 'https://www.pexels.com', category: '图片素材', note: '免费摄影图片与视频素材库。' }
    ]
  },
  {
    id: 'continuous-learning',
    eyebrow: '持续学习',
    title: '持续学习',
    description: '收录 AI 相关的教程、课程和资源。',
    badge: '学习资料',
    tools: [
      { name: 'AgentGuide', url: 'https://adongwanai.github.io/AgentGuide/', category: '学习资料', note: 'Agent 模式学习资料汇总。' },
      { name: 'AI Agents From Zero', url: 'https://github.com/didilili/ai-agents-from-zero', category: 'GitHub', note: '从零学习 AI Agent 的 GitHub 项目，适合作为 Agent 入门资料。' },
      { name: 'Ai-Learn', url: 'https://github.com/tangyudi/Ai-Learn', category: 'GitHub', note: 'AI 学习资料仓库，适合系统整理 AI 基础、工具和实践内容。' },
      { name: 'LLM Course', url: 'https://github.com/mlabonne/llm-course', category: 'GitHub', note: '系统学习大语言模型、微调、量化、RAG 和 Agent 的开源课程。' }
    ]
  }
]

export const stats = [
  { value: '45+', label: 'AI 应用' },
  { value: '24+', label: '模型入口' },
  { value: 'AI 使用', label: '新分类' }
]