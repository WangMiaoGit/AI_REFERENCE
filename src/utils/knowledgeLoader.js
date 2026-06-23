// 自动扫描知识库 Markdown 文件，并从 Front Matter 中生成文章数据。
const markdownModules = import.meta.glob('@/assets/learn/**/*.md', {
  query: '?raw',
  import: 'default',
  eager: true,
})

const folderCategoryMap = {
  common: 'common',
  'ai-route': 'AI 路线',
}

const defaultMeta = {
  category: '未分类',
  level: '未标记',
  source: '自整理',
  date: '',
  readTime: '未知',
  description: '',
  tags: [],
}

const toCamelSafeId = (filePath) => filePath
  .split('/')
  .pop()
  .replace(/\.md$/i, '')
  .replace(/[^\w\u4e00-\u9fa5-]+/g, '-')
  .replace(/^-+|-+$/g, '')

const getCategoryFromFolder = (filePath) => {
  const learnPath = filePath.split('/learn/')[1] || ''
  const folderName = learnPath.split('/')[0]
  return folderCategoryMap[folderName] || folderName || defaultMeta.category
}

const parseValue = (value) => value.trim().replace(/^[’'"]|[’'"]$/g, '')

const parseFrontMatter = (rawContent, filePath) => {
  const normalizedContent = rawContent.replace(/^\uFEFF/, '').replace(/\r\n/g, '\n')
  const matched = normalizedContent.match(/^---\n([\s\S]*?)\n---\n?([\s\S]*)$/)

  if (!matched) {
    const fallbackTitle = rawContent.match(/^#\s+(.+)$/m)?.[1] || toCamelSafeId(filePath)

    return {
      meta: {
        ...defaultMeta,
        id: toCamelSafeId(filePath),
        title: fallbackTitle,
      },
      content: normalizedContent,
    }
  }

  const [, frontMatter, content] = matched
  const meta = { ...defaultMeta }
  const lines = frontMatter.split('\n')
  let activeArrayKey = ''

  lines.forEach((line) => {
    const trimmed = line.trim()
    if (!trimmed) return

    if (activeArrayKey && trimmed.startsWith('- ')) {
      meta[activeArrayKey].push(parseValue(trimmed.replace(/^-\s+/, '')))
      return
    }

    const separatorIndex = trimmed.indexOf(':')
    if (separatorIndex === -1) return

    const key = trimmed.slice(0, separatorIndex).trim()
    const value = trimmed.slice(separatorIndex + 1).trim()

    if (!value) {
      meta[key] = []
      activeArrayKey = key
      return
    }

    activeArrayKey = ''
    meta[key] = parseValue(value)
  })

  return {
    meta: {
      ...meta,
      id: meta.id || toCamelSafeId(filePath),
      title: meta.title || toCamelSafeId(filePath),
      tags: Array.isArray(meta.tags) ? meta.tags : [],
    },
    content: content.trimStart(),
  }
}

export const knowledgeArticles = Object.entries(markdownModules)
  .map(([filePath, rawContent]) => {
    const { meta, content } = parseFrontMatter(rawContent, filePath)
    const folderCategory = getCategoryFromFolder(filePath)

    return {
      ...meta,
      category: folderCategory,
      filePath,
      content,
    }
  })
  .sort((prev, next) => String(next.date).localeCompare(String(prev.date)))

export const knowledgeCategories = [
  '全部',
  ...Array.from(new Set(knowledgeArticles.map((article) => article.category))).filter(Boolean),
]

export const knowledgeSidebarGroups = knowledgeCategories
  .filter((category) => category !== '全部')
  .map((category) => ({
    category,
    articles: knowledgeArticles.filter((article) => article.category === category),
  }))

export const getKnowledgeArticleById = (id) => knowledgeArticles.find((article) => article.id === id)
