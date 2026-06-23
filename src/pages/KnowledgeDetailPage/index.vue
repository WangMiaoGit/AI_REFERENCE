<script setup>
import { computed } from 'vue'
import { useRoute, useRouter } from 'vue-router'
import { getKnowledgeArticleById } from '@/utils/knowledgeLoader'

const route = useRoute()
const router = useRouter()

const article = computed(() => getKnowledgeArticleById(route.params.id))

// 将 Markdown 文本转换成安全的基础 HTML，满足当前知识库阅读需求，后续可替换为 markdown-it。
const markdownHtml = computed(() => {
  if (!article.value?.content) return ''

  const escapeHtml = (text) => text
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')

  const parseInline = (text) => escapeHtml(text)
    .replace(/`([^`]+)`/g, '<code>$1</code>')
    .replace(/\*\*([^*]+)\*\*/g, '<strong>$1</strong>')
    .replace(/\[([^\]]+)\]\(([^)]+)\)/g, '<a href="$2" target="_blank" rel="noopener noreferrer">$1</a>')

  const lines = article.value.content.split('\n')
  const blocks = []
  let listItems = []
  let tableRows = []
  let codeLines = []
  let inCodeBlock = false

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
      blocks.push(`<h1>${parseInline(line.replace(/^#\s+/, ''))}</h1>`)
      return
    }

    if (/^##\s+/.test(line)) {
      blocks.push(`<h2>${parseInline(line.replace(/^##\s+/, ''))}</h2>`)
      return
    }

    if (/^###\s+/.test(line)) {
      blocks.push(`<h3>${parseInline(line.replace(/^###\s+/, ''))}</h3>`)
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

const goBack = () => {
  router.push('/knowledge')
}
</script>

<template>
  <main class="knowledge-detail-page">
    <section v-if="article" class="reader-shell">
      <nav class="reader-toolbar" aria-label="文章操作栏">
        <button type="button" class="back-button" @click="goBack">返回知识库</button>
        <div class="reader-meta">
          <span>{{ article.category }}</span>
          <span>{{ article.level }}</span>
          <span>{{ article.readTime }}</span>
        </div>
      </nav>

      <header class="reader-header">
        <p class="eyebrow">Knowledge Article</p>
        <h1>{{ article.title }}</h1>
        <p>{{ article.description }}</p>
        <div class="reader-tags">
          <span v-for="tag in article.tags" :key="tag"># {{ tag }}</span>
        </div>
      </header>

      <article class="markdown-reader" v-html="markdownHtml"></article>
    </section>

    <section v-else class="not-found-card">
      <p class="eyebrow">Article Missing</p>
      <h1>没有找到这篇知识库文章</h1>
      <button type="button" class="back-button" @click="goBack">返回知识库</button>
    </section>
  </main>
</template>

<style scoped>
.knowledge-detail-page {
  min-height: 100vh;
  padding: 2rem;
  color: #eef6ff;
  background:
    radial-gradient(circle at 18% 0%, rgba(34, 211, 238, 0.2), transparent 28rem),
    radial-gradient(circle at 88% 18%, rgba(59, 130, 246, 0.18), transparent 30rem),
    linear-gradient(135deg, #08111f 0%, #101827 55%, #08101d 100%);
}

.reader-shell,
.not-found-card {
  max-width: 1120px;
  margin: 0 auto;
  border: 1px solid rgba(148, 163, 184, 0.18);
  border-radius: 26px;
  background: rgba(15, 23, 42, 0.78);
  box-shadow: 0 24px 70px rgba(0, 0, 0, 0.3);
  backdrop-filter: blur(18px);
}

.reader-shell {
  padding: 1.2rem;
}

.not-found-card {
  padding: 2rem;
}

.reader-toolbar {
  display: flex;
  align-items: center;
  justify-content: space-between;
  padding: 0.8rem;
}

.back-button {
  min-height: 40px;
  padding: 0 1rem;
  border: 1px solid rgba(103, 232, 249, 0.4);
  border-radius: 999px;
  background: rgba(8, 145, 178, 0.18);
  color: #ecfeff;
  cursor: pointer;
  font-weight: 800;
}

.reader-meta {
  display: flex;
  align-items: center;
}

.reader-meta span {
  padding: 0.3rem 0.6rem;
  border-radius: 999px;
  background: rgba(148, 163, 184, 0.12);
  color: #bfdbfe;
  font-size: 0.78rem;
  font-weight: 800;
}

.reader-meta span + span {
  margin-left: 0.5rem;
}

.reader-header {
  padding: 2.2rem 1.2rem 1.5rem;
  border-bottom: 1px solid rgba(148, 163, 184, 0.16);
}

.eyebrow {
  margin: 0 0 0.75rem;
  color: #67e8f9;
  font-size: 0.76rem;
  font-weight: 900;
  letter-spacing: 0.18em;
  text-transform: uppercase;
}

.reader-header h1,
.not-found-card h1 {
  max-width: 860px;
  margin: 0;
  color: #fff;
  font-size: clamp(2rem, 5vw, 4.2rem);
  line-height: 1.05;
  letter-spacing: -0.06em;
}

.reader-header p {
  max-width: 780px;
  margin: 1rem 0 0;
  color: #aebbd1;
  line-height: 1.85;
}

.reader-tags {
  display: flex;
  flex-wrap: wrap;
  margin-top: 1rem;
}

.reader-tags span {
  margin: 0.45rem 0.5rem 0 0;
  color: #67e8f9;
  font-weight: 800;
}

.markdown-reader {
  padding: 1.2rem;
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
  font-size: 2.2rem;
}

.markdown-reader :deep(h2) {
  margin: 2.2rem 0 0.9rem;
  padding-top: 1rem;
  border-top: 1px solid rgba(148, 163, 184, 0.14);
  font-size: 1.6rem;
}

.markdown-reader :deep(h3) {
  margin: 1.6rem 0 0.6rem;
  color: #bfdbfe;
  font-size: 1.22rem;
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
  border-collapse: collapse;
  min-width: 680px;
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

@media (max-width: 720px) {
  .knowledge-detail-page {
    padding: 1rem;
  }

  .reader-toolbar {
    display: block;
  }

  .reader-meta {
    flex-wrap: wrap;
    margin-top: 0.75rem;
  }

  .reader-meta span {
    margin: 0.35rem 0.35rem 0 0;
  }

  .reader-meta span + span {
    margin-left: 0;
  }

  .reader-header,
  .markdown-reader {
    padding: 1rem;
  }
}
</style>
