<script setup>
import { computed, ref } from 'vue'
import { knowledgeArticles, knowledgeSidebarGroups } from '@/utils/knowledgeLoader'

const activeArticleId = ref(knowledgeArticles[0]?.id || '')

const activeArticle = computed(() => knowledgeArticles.find((article) => article.id === activeArticleId.value))

const createHeadingId = (text, index) => `heading-${index}-${text
  .toLowerCase()
  .replace(/[^\w\u4e00-\u9fa5]+/g, '-')
  .replace(/^-+|-+$/g, '')}`

const articleToc = computed(() => {
  if (!activeArticle.value?.content) return []

  return activeArticle.value.content
    .split('\n')
    .map((line) => line.match(/^(#{1,3})\s+(.+)$/))
    .filter(Boolean)
    .map((match, index) => ({
      id: createHeadingId(match[2], index),
      level: match[1].length,
      title: match[2].replace(/`([^`]+)`/g, '$1').replace(/\*\*([^*]+)\*\*/g, '$1'),
    }))
})

// 将 Markdown 转换为基础 HTML，保证文档站页面无需额外依赖即可阅读文章。
const markdownHtml = computed(() => {
  if (!activeArticle.value?.content) return ''

  const escapeHtml = (text) => text
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')

  const parseInline = (text) => escapeHtml(text)
    .replace(/`([^`]+)`/g, '<code>$1</code>')
    .replace(/\*\*([^*]+)\*\*/g, '<strong>$1</strong>')
    .replace(/\[([^\]]+)\]\(([^)]+)\)/g, '<a href="$2" target="_blank" rel="noopener noreferrer">$1</a>')

  const lines = activeArticle.value.content.split('\n')
  const blocks = []
  let listItems = []
  let tableRows = []
  let codeLines = []
  let inCodeBlock = false
  let headingIndex = 0

  const flushList = () => {
    if (!listItems.length) return
    blocks.push(`<ul>${listItems.map((item) => `<li>${parseInline(item)}</li>`).join('')}</ul>`)
    listItems = []
  }

  const flushTable = () => {
    if (!tableRows.length) return
    const validRows = tableRows.filter((row) => !/^\|?\s*:?-{3,}:?\s*(\|\s*:?-{3,}:?\s*)+\|?$/.test(row))
    const [head, ...body] = validRows.map((row) => row.split('|').map((cell) => cell.trim()).filter(Boolean))

    if (head?.length) {
      const thead = `<thead><tr>${head.map((cell) => `<th>${parseInline(cell)}</th>`).join('')}</tr></thead>`
      const tbody = `<tbody>${body.map((row) => `<tr>${row.map((cell) => `<td>${parseInline(cell)}</td>`).join('')}</tr>`).join('')}</tbody>`
      blocks.push(`<div class="table-scroll"><table>${thead}${tbody}</table></div>`)
    }

    tableRows = []
  }

  const flushCode = () => {
    if (!codeLines.length) return
    blocks.push(`<pre><code>${escapeHtml(codeLines.join('\n'))}</code></pre>`)
    codeLines = []
  }

  lines.forEach((rawLine) => {
    const line = rawLine.trimEnd()

    if (line.startsWith('```')) {
      if (inCodeBlock) {
        flushCode()
        inCodeBlock = false
      } else {
        flushList()
        flushTable()
        inCodeBlock = true
      }
      return
    }

    if (inCodeBlock) {
      codeLines.push(rawLine)
      return
    }

    if (!line.trim()) {
      flushList()
      flushTable()
      return
    }

    if (line.includes('|') && line.trim().startsWith('|')) {
      flushList()
      tableRows.push(line)
      return
    }

    flushTable()

    if (/^-\s+/.test(line)) {
      listItems.push(line.replace(/^-\s+/, ''))
      return
    }

    flushList()

    if (/^#\s+/.test(line)) {
      const title = line.replace(/^#\s+/, '')
      blocks.push(`<h1 id="${createHeadingId(title, headingIndex)}">${parseInline(title)}</h1>`)
      headingIndex += 1
      return
    }

    if (/^##\s+/.test(line)) {
      const title = line.replace(/^##\s+/, '')
      blocks.push(`<h2 id="${createHeadingId(title, headingIndex)}">${parseInline(title)}</h2>`)
      headingIndex += 1
      return
    }

    if (/^###\s+/.test(line)) {
      const title = line.replace(/^###\s+/, '')
      blocks.push(`<h3 id="${createHeadingId(title, headingIndex)}">${parseInline(title)}</h3>`)
      headingIndex += 1
      return
    }

    if (/^>\s?/.test(line)) {
      blocks.push(`<blockquote>${parseInline(line.replace(/^>\s?/, ''))}</blockquote>`)
      return
    }

    if (/^---+$/.test(line)) {
      blocks.push('<hr>')
      return
    }

    blocks.push(`<p>${parseInline(line)}</p>`)
  })

  flushList()
  flushTable()
  flushCode()

  return blocks.join('')
})

const selectArticle = (article) => {
  activeArticleId.value = article.id
}

const scrollToHeading = (headingId) => {
  document.getElementById(headingId)?.scrollIntoView({ behavior: 'smooth', block: 'start' })
}
</script>

<template>
  <main class="docs-page">
    <aside class="docs-sidebar" aria-label="知识库文档菜单">
      <div class="sidebar-header">
        <p>Knowledge Docs</p>
        <h1>知识库文档</h1>
        <span>按 learn 二级目录自动生成分类菜单</span>
      </div>

      <nav class="docs-menu">
        <section v-for="group in knowledgeSidebarGroups" :key="group.category" class="menu-group">
          <h2>{{ group.category }}</h2>
          <button
            v-for="article in group.articles"
            :key="article.id"
            :class="['menu-link', { active: activeArticleId === article.id }]"
            type="button"
            @click="selectArticle(article)"
          >
            <span>{{ article.title }}</span>
            <small>{{ article.level }} · {{ article.readTime }}</small>
          </button>
        </section>
      </nav>
    </aside>

    <section class="docs-content" v-if="activeArticle">
      <header class="article-header">
        <div class="article-meta">
          <span>{{ activeArticle.category }}</span>
          <span>{{ activeArticle.level }}</span>
          <span>{{ activeArticle.date }}</span>
        </div>
        <h1>{{ activeArticle.title }}</h1>
        <p>{{ activeArticle.description }}</p>
        <div class="article-tags">
          <span v-for="tag in activeArticle.tags" :key="tag"># {{ tag }}</span>
        </div>
      </header>

      <article class="markdown-reader" v-html="markdownHtml"></article>
    </section>

    <aside v-if="activeArticle && articleToc.length" class="toc-panel" aria-label="当前文章标题导航">
      <p>本文目录</p>
      <button
        v-for="heading in articleToc"
        :key="heading.id"
        :class="['toc-link', `level-${heading.level}`]"
        type="button"
        @click="scrollToHeading(heading.id)"
      >
        {{ heading.title }}
      </button>
    </aside>

    <section v-if="!activeArticle" class="empty-docs">
      <h1>暂无知识库文章</h1>
      <p>请在 src/assets/learn 下新增分类文件夹和 Markdown 文档。</p>
    </section>
  </main>
</template>

<style scoped>
.docs-page {
  display: grid;
  grid-template-columns: 320px minmax(0, 1fr) 260px;
  min-height: calc(100vh - 72px);
  color: #e5eefc;
  background:
    radial-gradient(circle at 8% 0%, rgba(34, 211, 238, 0.16), transparent 28rem),
    linear-gradient(135deg, #08111f 0%, #111827 56%, #080f1d 100%);
}

.docs-sidebar {
  position: sticky;
  top: 72px;
  height: calc(100vh - 72px);
  overflow-y: auto;
  padding: 1.4rem;
  border-right: 1px solid rgba(148, 163, 184, 0.16);
  background: rgba(15, 23, 42, 0.74);
  backdrop-filter: blur(18px);
}

.sidebar-header {
  padding: 1rem;
  border: 1px solid rgba(148, 163, 184, 0.14);
  border-radius: 18px;
  background: rgba(255, 255, 255, 0.04);
}

.sidebar-header p {
  margin: 0 0 0.5rem;
  color: #67e8f9;
  font-size: 0.72rem;
  font-weight: 900;
  letter-spacing: 0.16em;
  text-transform: uppercase;
}

.sidebar-header h1 {
  margin: 0;
  color: #fff;
  font-size: 1.35rem;
}

.sidebar-header span {
  display: block;
  margin-top: 0.55rem;
  color: #94a3b8;
  font-size: 0.86rem;
  line-height: 1.6;
}

.docs-menu {
  margin-top: 1rem;
}

.menu-group + .menu-group {
  margin-top: 1.2rem;
}

.menu-group h2 {
  margin: 0 0 0.6rem;
  padding: 0 0.4rem;
  color: #bfdbfe;
  font-size: 0.86rem;
  letter-spacing: 0.08em;
  text-transform: uppercase;
}

.menu-link {
  display: block;
  width: 100%;
  margin-top: 0.45rem;
  padding: 0.8rem 0.9rem;
  border: 1px solid transparent;
  border-radius: 14px;
  background: transparent;
  color: #c7d2fe;
  cursor: pointer;
  text-align: left;
  transition: all 0.2s ease;
}

.menu-link:hover,
.menu-link.active {
  border-color: rgba(103, 232, 249, 0.38);
  background: rgba(8, 145, 178, 0.18);
  color: #fff;
}

.menu-link span,
.menu-link small {
  display: block;
}

.menu-link span {
  font-weight: 800;
  line-height: 1.5;
}

.menu-link small {
  margin-top: 0.35rem;
  color: #8fb4c9;
}

.docs-content,
.empty-docs {
  min-width: 0;
  padding: 2.5rem clamp(1.5rem, 4vw, 4rem);
}

.article-header {
  max-width: 920px;
  padding-bottom: 1.5rem;
  border-bottom: 1px solid rgba(148, 163, 184, 0.16);
}

.article-meta {
  display: flex;
  flex-wrap: wrap;
}

.article-meta span {
  margin: 0 0.5rem 0.5rem 0;
  padding: 0.32rem 0.62rem;
  border-radius: 999px;
  background: rgba(14, 165, 233, 0.14);
  color: #a5f3fc;
  font-size: 0.76rem;
  font-weight: 900;
}

.article-header h1 {
  margin: 0.75rem 0 0;
  color: #fff;
  font-size: clamp(2rem, 5vw, 3.8rem);
  line-height: 1.08;
  letter-spacing: -0.06em;
}

.article-header p {
  max-width: 780px;
  margin: 1rem 0 0;
  color: #aebbd1;
  line-height: 1.85;
}

.article-tags {
  display: flex;
  flex-wrap: wrap;
  margin-top: 1rem;
}

.article-tags span {
  margin: 0.45rem 0.5rem 0 0;
  color: #67e8f9;
  font-weight: 800;
}

.markdown-reader {
  max-width: 920px;
  padding: 1.4rem 0 3rem;
  color: #dbe7f8;
  font-size: 1rem;
  line-height: 1.9;
}

.markdown-reader :deep(h1),
.markdown-reader :deep(h2),
.markdown-reader :deep(h3) {
  color: #fff;
  line-height: 1.25;
}

.markdown-reader :deep(h1) {
  margin: 1.6rem 0 1rem;
  font-size: 2rem;
}

.markdown-reader :deep(h2) {
  margin: 2.2rem 0 0.9rem;
  padding-top: 1rem;
  border-top: 1px solid rgba(148, 163, 184, 0.14);
  font-size: 1.5rem;
}

.markdown-reader :deep(h3) {
  margin: 1.6rem 0 0.6rem;
  color: #bfdbfe;
  font-size: 1.18rem;
}

.markdown-reader :deep(p) {
  margin: 0.75rem 0;
  color: #c4d3e8;
}

.markdown-reader :deep(ul) {
  margin: 0.8rem 0 1rem;
  padding-left: 1.4rem;
}

.markdown-reader :deep(li) {
  margin: 0.38rem 0;
  color: #c4d3e8;
}

.markdown-reader :deep(strong) {
  color: #f8fafc;
}

.markdown-reader :deep(code) {
  padding: 0.14rem 0.36rem;
  border-radius: 6px;
  background: rgba(15, 23, 42, 0.9);
  color: #67e8f9;
}

.markdown-reader :deep(pre) {
  overflow: auto;
  padding: 1rem;
  border: 1px solid rgba(148, 163, 184, 0.16);
  border-radius: 16px;
  background: rgba(2, 6, 23, 0.76);
}

.markdown-reader :deep(blockquote) {
  margin: 1rem 0;
  padding: 0.9rem 1rem;
  border-left: 4px solid #22d3ee;
  border-radius: 12px;
  background: rgba(8, 145, 178, 0.12);
  color: #dff7ff;
}

.markdown-reader :deep(a) {
  color: #67e8f9;
  font-weight: 800;
  text-decoration: none;
}

.markdown-reader :deep(hr) {
  border: none;
  border-top: 1px solid rgba(148, 163, 184, 0.16);
  margin: 2rem 0;
}

.markdown-reader :deep(.table-scroll) {
  overflow-x: auto;
  margin: 1rem 0;
}

.markdown-reader :deep(table) {
  width: 100%;
  min-width: 680px;
  border-collapse: collapse;
}

.markdown-reader :deep(th),
.markdown-reader :deep(td) {
  padding: 0.75rem;
  border: 1px solid rgba(148, 163, 184, 0.18);
  text-align: left;
}

.markdown-reader :deep(th) {
  background: rgba(14, 165, 233, 0.16);
  color: #ecfeff;
}

.markdown-reader :deep(td) {
  color: #c4d3e8;
}

.markdown-reader :deep(h1),
.markdown-reader :deep(h2),
.markdown-reader :deep(h3) {
  scroll-margin-top: 96px;
}

.toc-panel {
  position: sticky;
  top: 72px;
  height: calc(100vh - 72px);
  overflow-y: auto;
  padding: 1.6rem 1rem;
  border-left: 1px solid rgba(148, 163, 184, 0.14);
  background: rgba(15, 23, 42, 0.46);
  backdrop-filter: blur(16px);
}

.toc-panel p {
  margin: 0 0 0.8rem;
  color: #67e8f9;
  font-size: 0.75rem;
  font-weight: 900;
  letter-spacing: 0.14em;
  text-transform: uppercase;
}

.toc-link {
  display: block;
  width: 100%;
  margin-top: 0.35rem;
  padding: 0.42rem 0.5rem;
  border: none;
  border-left: 2px solid rgba(148, 163, 184, 0.18);
  background: transparent;
  color: #9fb0c9;
  cursor: pointer;
  font-size: 0.84rem;
  line-height: 1.45;
  text-align: left;
  transition: all 0.2s ease;
}

.toc-link:hover {
  border-left-color: #22d3ee;
  color: #ecfeff;
  background: rgba(8, 145, 178, 0.12);
}

.toc-link.level-1 {
  color: #dbeafe;
  font-weight: 900;
}

.toc-link.level-2 {
  padding-left: 0.95rem;
}

.toc-link.level-3 {
  padding-left: 1.45rem;
  font-size: 0.8rem;
}

.empty-docs {
  color: #c4d3e8;
}

@media (max-width: 1180px) {
  .docs-page {
    grid-template-columns: 300px minmax(0, 1fr);
  }

  .toc-panel {
    display: none;
  }
}

@media (max-width: 920px) {
  .docs-page {
    grid-template-columns: 1fr;
  }

  .docs-sidebar {
    position: static;
    height: auto;
    max-height: none;
  }

  .docs-content,
  .empty-docs {
    padding: 1.5rem;
  }
}
</style>
