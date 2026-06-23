<script setup>
import { computed, ref } from 'vue'
import { useRouter } from 'vue-router'
import {
  featuredTopics,
  knowledgeStats,
  knowledgeWorkflow,
  learningRoadmap,
} from '@/config/knowledge'
import { knowledgeArticles, knowledgeCategories } from '@/utils/knowledgeLoader'

const router = useRouter()
const activeCategory = ref('全部')

// 根据当前分类筛选文章，后续接入搜索时可以继续在这里组合过滤条件。
const filteredArticles = computed(() => {
  if (activeCategory.value === '全部') return knowledgeArticles
  return knowledgeArticles.filter((article) => article.category === activeCategory.value)
})

const updateCategory = (category) => {
  activeCategory.value = category
}

const openArticle = (article) => {
  router.push(`/knowledge/${article.id}`)
}
</script>

<template>
  <main class="knowledge-page">
    <section class="knowledge-hero section-card">
      <div class="hero-copy">
        <p class="eyebrow">AI Knowledge Vault</p>
        <h1>把碎片资料沉淀成可复盘的个人知识库。</h1>
        <p class="hero-desc">
          围绕 AI Agent、RAG、Prompt 工程、前端工程与面试求职，把文章、路线、专题和实践记录统一整理成长期可维护的学习系统。
        </p>
        <div class="hero-actions">
          <button class="primary-action" type="button" @click="router.push('/knowledge/article-list')">查看文档</button>
          <a class="ghost-action" href="#roadmap">学习路线</a>
        </div>
      </div>

      <aside class="vault-panel" aria-label="知识库运行状态">
        <div class="vault-orbit">
          <span class="orbit-ring ring-a"></span>
          <span class="orbit-ring ring-b"></span>
          <span class="vault-core">KB</span>
          <span class="vault-node node-one">Agent</span>
          <span class="vault-node node-two">RAG</span>
          <span class="vault-node node-three">Prompt</span>
          <span class="vault-node node-four">FE</span>
        </div>
      </aside>
    </section>

    <section class="stats-grid" aria-label="知识库统计">
      <article v-for="item in knowledgeStats" :key="item.label" class="stat-card">
        <strong>{{ item.value }}</strong>
        <span>{{ item.label }}</span>
        <p>{{ item.description }}</p>
      </article>
    </section>

    <section id="roadmap" class="section-card roadmap-section">
      <div class="section-heading">
        <p class="eyebrow">Learning Path</p>
        <h2>6 步学习路线</h2>
        <span>从基础认知到作品集输出，按阶段沉淀可复用能力。</span>
      </div>

      <div class="roadmap-grid">
        <article v-for="item in learningRoadmap" :key="item.step" class="roadmap-card">
          <div class="step-index">{{ item.step }}</div>
          <div class="step-content">
            <div class="step-meta">
              <span>{{ item.level }}</span>
              <span>{{ item.count }}</span>
            </div>
            <h3>{{ item.title }}</h3>
            <p>{{ item.description }}</p>
          </div>
        </article>
      </div>
    </section>

    <section id="article-list" class="section-card article-section">
      <div class="section-heading inline-heading">
        <div>
          <p class="eyebrow">Resource Index</p>
          <h2>知识文章索引</h2>
          <span>按分类管理 Markdown 资料，后续可扩展搜索、详情页与阅读进度。</span>
        </div>
      </div>

      <div class="category-tabs" aria-label="知识库分类筛选">
        <button
          v-for="category in knowledgeCategories"
          :key="category"
          :class="['category-tab', { active: activeCategory === category }]"
          type="button"
          @click="updateCategory(category)"
        >
          {{ category }}
        </button>
      </div>

      <div class="article-grid">
        <article
          v-for="article in filteredArticles"
          :key="article.id"
          class="article-card"
          role="button"
          tabindex="0"
          @click="openArticle(article)"
          @keydown.enter="openArticle(article)"
        >
          <div class="article-topline">
            <span class="article-category">{{ article.category }}</span>
            <span class="article-level">{{ article.level }}</span>
          </div>
          <h3>{{ article.title }}</h3>
          <p>{{ article.description }}</p>
          <div class="article-tags">
            <span v-for="tag in article.tags" :key="tag"># {{ tag }}</span>
          </div>
          <div class="article-footer">
            <span>{{ article.source }} · {{ article.date }}</span>
            <strong>{{ article.readTime }} · 查看</strong>
          </div>
        </article>

        <div v-if="filteredArticles.length === 0" class="empty-card">
          当前分类还没有文章，后续可以在 <strong>src/config/knowledge.js</strong> 中继续追加。
        </div>
      </div>
    </section>

    <section class="section-card topic-section">
      <div class="section-heading">
        <p class="eyebrow">Featured Topics</p>
        <h2>精选专题</h2>
        <span>围绕长期学习目标建立专题，把零散资料逐步变成体系。</span>
      </div>

      <div class="topic-grid">
        <article
          v-for="topic in featuredTopics"
          :key="topic.title"
          :class="['topic-card', `accent-${topic.accent}`]"
        >
          <span>{{ topic.articleCount }}</span>
          <h3>{{ topic.title }}</h3>
          <p>{{ topic.subtitle }}</p>
        </article>
      </div>
    </section>

    <section class="section-card workflow-section">
      <div class="section-heading">
        <p class="eyebrow">Knowledge Workflow</p>
        <h2>知识沉淀流程</h2>
        <span>每一份资料都要经过收集、分类、摘要、实践和复盘，最终转化成自己的能力。</span>
      </div>

      <div class="workflow-line">
        <article v-for="(item, index) in knowledgeWorkflow" :key="item.title" class="workflow-card">
          <span>{{ String(index + 1).padStart(2, '0') }}</span>
          <h3>{{ item.title }}</h3>
          <p>{{ item.description }}</p>
        </article>
      </div>
    </section>
  </main>
</template>

<style scoped>
.knowledge-page {
  min-height: 100vh;
  padding: 2rem;
  color: #eef6ff;
  background:
    radial-gradient(circle at 12% 8%, rgba(34, 211, 238, 0.2), transparent 28rem),
    radial-gradient(circle at 88% 12%, rgba(129, 140, 248, 0.18), transparent 30rem),
    linear-gradient(135deg, #08111f 0%, #111827 52%, #09101c 100%);
}

.section-card {
  position: relative;
  overflow: hidden;
  margin-bottom: 1.5rem;
  padding: 2rem;
  border: 1px solid rgba(148, 163, 184, 0.18);
  border-radius: 24px;
  background: rgba(15, 23, 42, 0.72);
  box-shadow: 0 24px 70px rgba(0, 0, 0, 0.28);
  backdrop-filter: blur(18px);
}

.section-card::before {
  content: '';
  position: absolute;
  inset: 0;
  pointer-events: none;
  background-image:
    linear-gradient(rgba(148, 163, 184, 0.06) 1px, transparent 1px),
    linear-gradient(90deg, rgba(148, 163, 184, 0.06) 1px, transparent 1px);
  background-size: 32px 32px;
  mask-image: linear-gradient(180deg, rgba(0, 0, 0, 0.75), transparent);
}

.knowledge-hero {
  display: grid;
  grid-template-columns: minmax(0, 1.2fr) minmax(280px, 0.8fr);
  align-items: center;
  min-height: 430px;
}

.hero-copy,
.vault-panel,
.section-heading,
.roadmap-grid,
.article-grid,
.topic-grid,
.workflow-line,
.category-tabs,
.stats-grid {
  position: relative;
  z-index: 1;
}

.eyebrow {
  margin: 0 0 0.75rem;
  color: #67e8f9;
  font-size: 0.76rem;
  font-weight: 800;
  letter-spacing: 0.18em;
  text-transform: uppercase;
}

.hero-copy h1 {
  max-width: 760px;
  margin: 0;
  color: #f8fbff;
  font-size: clamp(2.4rem, 6vw, 5.2rem);
  line-height: 0.98;
  letter-spacing: -0.08em;
}

.hero-desc {
  max-width: 680px;
  margin: 1.4rem 0 0;
  color: #aebbd1;
  font-size: 1.05rem;
  line-height: 1.9;
}

.hero-actions {
  display: flex;
  align-items: center;
  margin-top: 2rem;
}

.hero-actions a + a {
  margin-left: 0.8rem;
}

.primary-action,
.ghost-action {
  display: inline-flex;
  align-items: center;
  justify-content: center;
  min-height: 44px;
  padding: 0 1.25rem;
  border-radius: 999px;
  color: #fff;
  cursor: pointer;
  font-weight: 700;
  text-decoration: none;
  transition: transform 0.25s ease, box-shadow 0.25s ease, border-color 0.25s ease;
}

.primary-action {
  border: none;
  background: linear-gradient(135deg, #06b6d4, #3b82f6);
  box-shadow: 0 14px 38px rgba(14, 165, 233, 0.28);
}

.ghost-action {
  border: 1px solid rgba(148, 163, 184, 0.28);
  background: rgba(255, 255, 255, 0.06);
}

.primary-action:hover,
.ghost-action:hover {
  transform: translateY(-2px);
}

.vault-panel {
  display: flex;
  justify-content: center;
}

.vault-orbit {
  position: relative;
  width: 320px;
  height: 320px;
  border-radius: 50%;
  background: radial-gradient(circle, rgba(34, 211, 238, 0.18), rgba(15, 23, 42, 0.2) 58%, transparent 60%);
}

.orbit-ring {
  position: absolute;
  inset: 34px;
  border: 1px solid rgba(125, 211, 252, 0.34);
  border-radius: 50%;
}

.ring-a {
  transform: rotateX(66deg) rotateZ(20deg);
}

.ring-b {
  inset: 72px;
  transform: rotateY(62deg) rotateZ(-26deg);
}

.vault-core {
  position: absolute;
  top: 50%;
  left: 50%;
  display: flex;
  width: 86px;
  height: 86px;
  align-items: center;
  justify-content: center;
  border: 1px solid rgba(103, 232, 249, 0.45);
  border-radius: 24px;
  background: linear-gradient(135deg, rgba(6, 182, 212, 0.75), rgba(59, 130, 246, 0.86));
  box-shadow: 0 0 40px rgba(34, 211, 238, 0.34);
  color: #fff;
  font-size: 1.6rem;
  font-weight: 900;
  transform: translate(-50%, -50%);
}

.vault-node {
  position: absolute;
  padding: 0.4rem 0.7rem;
  border: 1px solid rgba(148, 163, 184, 0.22);
  border-radius: 999px;
  background: rgba(15, 23, 42, 0.82);
  color: #dbeafe;
  font-size: 0.78rem;
  font-weight: 800;
}

.node-one { top: 20px; left: 122px; }
.node-two { right: 10px; top: 142px; }
.node-three { bottom: 28px; left: 96px; }
.node-four { left: 10px; top: 138px; }

.stats-grid {
  display: grid;
  grid-template-columns: repeat(4, minmax(0, 1fr));
  margin-bottom: 1.5rem;
}

.stat-card {
  min-height: 140px;
  padding: 1.4rem;
  border: 1px solid rgba(148, 163, 184, 0.16);
  background: rgba(15, 23, 42, 0.58);
  backdrop-filter: blur(16px);
}

.stat-card + .stat-card {
  margin-left: 1rem;
}

.stat-card:first-child {
  border-radius: 22px 10px 10px 22px;
}

.stat-card:last-child {
  border-radius: 10px 22px 22px 10px;
}

.stat-card strong {
  display: block;
  color: #67e8f9;
  font-size: 2.2rem;
  line-height: 1;
}

.stat-card span {
  display: block;
  margin-top: 0.8rem;
  color: #fff;
  font-weight: 800;
}

.stat-card p {
  margin: 0.45rem 0 0;
  color: #94a3b8;
  font-size: 0.9rem;
  line-height: 1.6;
}

.section-heading {
  margin-bottom: 1.5rem;
}

.section-heading h2 {
  margin: 0;
  color: #fff;
  font-size: 2rem;
  letter-spacing: -0.04em;
}

.section-heading span {
  display: block;
  max-width: 680px;
  margin-top: 0.6rem;
  color: #9fb0c9;
  line-height: 1.8;
}

.roadmap-grid {
  display: grid;
  grid-template-columns: repeat(3, minmax(0, 1fr));
}

.roadmap-card {
  display: flex;
  min-height: 190px;
  padding: 1.2rem;
  border: 1px solid rgba(148, 163, 184, 0.16);
  border-radius: 18px;
  background: linear-gradient(180deg, rgba(30, 41, 59, 0.82), rgba(15, 23, 42, 0.74));
}

.roadmap-card:nth-child(n + 4) {
  margin-top: 1rem;
}

.roadmap-card:not(:nth-child(3n + 1)) {
  margin-left: 1rem;
}

.step-index {
  flex: 0 0 54px;
  color: rgba(103, 232, 249, 0.38);
  font-size: 1.7rem;
  font-weight: 900;
}

.step-meta {
  display: flex;
  align-items: center;
}

.step-meta span {
  padding: 0.25rem 0.55rem;
  border-radius: 999px;
  background: rgba(34, 211, 238, 0.1);
  color: #a5f3fc;
  font-size: 0.72rem;
  font-weight: 800;
}

.step-meta span + span {
  margin-left: 0.45rem;
}

.step-content h3,
.article-card h3,
.topic-card h3,
.workflow-card h3 {
  margin: 0.8rem 0 0;
  color: #fff;
}

.step-content p,
.article-card p,
.topic-card p,
.workflow-card p {
  margin: 0.7rem 0 0;
  color: #9fb0c9;
  line-height: 1.75;
}

.inline-heading {
  display: flex;
  align-items: end;
  justify-content: space-between;
}

.category-tabs {
  display: flex;
  flex-wrap: wrap;
  margin: -0.4rem 0 1.2rem;
}

.category-tab {
  margin: 0.4rem 0.5rem 0 0;
  padding: 0.65rem 0.95rem;
  border: 1px solid rgba(148, 163, 184, 0.2);
  border-radius: 999px;
  background: rgba(15, 23, 42, 0.76);
  color: #aebbd1;
  cursor: pointer;
  font-weight: 700;
  transition: all 0.25s ease;
}

.category-tab:hover,
.category-tab.active {
  border-color: rgba(103, 232, 249, 0.54);
  background: rgba(8, 145, 178, 0.24);
  color: #ecfeff;
}

.article-grid {
  display: grid;
  grid-template-columns: repeat(2, minmax(0, 1fr));
}

.article-card,
.empty-card,
.topic-card,
.workflow-card {
  border: 1px solid rgba(148, 163, 184, 0.16);
  border-radius: 18px;
  background: rgba(15, 23, 42, 0.7);
}

.article-card {
  min-height: 250px;
  padding: 1.35rem;
  cursor: pointer;
  transition: transform 0.25s ease, border-color 0.25s ease, box-shadow 0.25s ease;
}

.article-card:hover,
.article-card:focus-visible {
  border-color: rgba(103, 232, 249, 0.5);
  box-shadow: 0 18px 48px rgba(8, 145, 178, 0.16);
  outline: none;
  transform: translateY(-3px);
}

.article-card:nth-child(even) {
  margin-left: 1rem;
}

.article-card:nth-child(n + 3) {
  margin-top: 1rem;
}

.article-topline,
.article-footer {
  display: flex;
  align-items: center;
  justify-content: space-between;
}

.article-category,
.article-level {
  padding: 0.28rem 0.55rem;
  border-radius: 999px;
  font-size: 0.72rem;
  font-weight: 900;
}

.article-category {
  background: rgba(14, 165, 233, 0.16);
  color: #7dd3fc;
}

.article-level {
  background: rgba(250, 204, 21, 0.12);
  color: #fde68a;
}

.article-tags {
  display: flex;
  flex-wrap: wrap;
  margin-top: 1rem;
}

.article-tags span {
  margin: 0.45rem 0.45rem 0 0;
  color: #67e8f9;
  font-size: 0.8rem;
  font-weight: 700;
}

.article-footer {
  margin-top: 1.2rem;
  padding-top: 1rem;
  border-top: 1px solid rgba(148, 163, 184, 0.14);
  color: #94a3b8;
  font-size: 0.86rem;
}

.article-footer strong {
  color: #fff;
}

.empty-card {
  grid-column: 1 / -1;
  padding: 1.4rem;
  color: #9fb0c9;
}

.topic-grid {
  display: grid;
  grid-template-columns: repeat(4, minmax(0, 1fr));
}

.topic-card {
  min-height: 180px;
  padding: 1.25rem;
}

.topic-card + .topic-card {
  margin-left: 1rem;
}

.topic-card span {
  color: #94a3b8;
  font-size: 0.8rem;
  font-weight: 800;
}

.accent-cyan { box-shadow: inset 0 4px 0 #22d3ee; }
.accent-violet { box-shadow: inset 0 4px 0 #a78bfa; }
.accent-amber { box-shadow: inset 0 4px 0 #f59e0b; }
.accent-green { box-shadow: inset 0 4px 0 #22c55e; }

.workflow-line {
  display: grid;
  grid-template-columns: repeat(5, minmax(0, 1fr));
}

.workflow-card {
  min-height: 150px;
  padding: 1.15rem;
}

.workflow-card + .workflow-card {
  margin-left: 0.85rem;
}

.workflow-card span {
  color: rgba(103, 232, 249, 0.52);
  font-size: 1.3rem;
  font-weight: 900;
}

@media (max-width: 1100px) {
  .knowledge-hero,
  .article-grid {
    grid-template-columns: 1fr;
  }

  .vault-panel {
    margin-top: 2rem;
  }

  .article-card:nth-child(even) {
    margin-left: 0;
  }

  .article-card + .article-card {
    margin-top: 1rem;
  }

  .stats-grid,
  .topic-grid,
  .workflow-line {
    grid-template-columns: repeat(2, minmax(0, 1fr));
  }

  .stat-card,
  .topic-card,
  .workflow-card {
    border-radius: 18px;
  }

  .stat-card + .stat-card,
  .topic-card + .topic-card,
  .workflow-card + .workflow-card {
    margin-left: 0;
  }

  .stat-card:nth-child(even),
  .topic-card:nth-child(even),
  .workflow-card:nth-child(even) {
    margin-left: 1rem;
  }

  .stat-card:nth-child(n + 3),
  .topic-card:nth-child(n + 3),
  .workflow-card:nth-child(n + 3) {
    margin-top: 1rem;
  }

  .roadmap-grid {
    grid-template-columns: repeat(2, minmax(0, 1fr));
  }

  .roadmap-card:not(:nth-child(3n + 1)) {
    margin-left: 0;
  }

  .roadmap-card:nth-child(even) {
    margin-left: 1rem;
  }

  .roadmap-card:nth-child(n + 3) {
    margin-top: 1rem;
  }
}

@media (max-width: 720px) {
  .knowledge-page {
    padding: 1rem;
  }

  .section-card {
    padding: 1.2rem;
    border-radius: 18px;
  }

  .stats-grid,
  .roadmap-grid,
  .topic-grid,
  .workflow-line {
    grid-template-columns: 1fr;
  }

  .stat-card,
  .roadmap-card,
  .topic-card,
  .workflow-card,
  .stat-card:nth-child(even),
  .roadmap-card:nth-child(even),
  .topic-card:nth-child(even),
  .workflow-card:nth-child(even) {
    margin-left: 0;
  }

  .stat-card + .stat-card,
  .roadmap-card + .roadmap-card,
  .topic-card + .topic-card,
  .workflow-card + .workflow-card {
    margin-top: 1rem;
  }

  .hero-actions {
    display: block;
  }

  .hero-actions a {
    width: 100%;
  }

  .hero-actions a + a {
    margin: 0.75rem 0 0;
  }

  .vault-orbit {
    width: 250px;
    height: 250px;
  }
}
</style>
