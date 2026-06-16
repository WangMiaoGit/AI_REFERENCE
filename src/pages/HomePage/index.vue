<script setup>
import DefaultLayout from '@/layouts/DefaultLayout.vue'
import SidebarNav from '@/components/SidebarNav.vue'
import SectionHeading from '@/components/SectionHeading.vue'
import ModelGrid from '@/components/ModelGrid.vue'
import SiteGrid from '@/components/SiteGrid.vue'
import BookmarkList from '@/components/BookmarkList.vue'
import { aiUsageSections, bookmarkSections, modelCategories, stats, toolCategories } from '@/config/navigation'
</script>

<template>
  <DefaultLayout>
    <template #sidebar>
      <SidebarNav />
    </template>

    <!-- Hero Section -->
    <section class="hero-section compact-hero">
      <!-- 页面内快速导航 -->
      <nav class="quick-nav" aria-label="页面内快速导航">
        <div class="nav-links">
          <a href="#models">热门模型</a>
          <a href="#china-models">国内模型</a>
          <a href="#tool-bookmarks">工具网站</a>
        </div>
      </nav>

      <div class="hero-grid">
        <div class="hero-copy">
          <p class="eyebrow">Curated AI Intelligence Map</p>
          <h1>海外模型优先，常用 AI 应用集中收录。</h1>
          <p class="hero-text">
            热门模型优先展示海外主流模型：ChatGPT、Claude、Gemini、Grok、NVIDIA Build 在前，然后接 DeepSeek、通义千问、腾讯元宝、智谱 GLM、MiniMax 等国内高频入口。
          </p>
          <div class="hero-actions">
            <a class="primary-btn" href="#models">查看热门模型</a>
            <a class="ghost-btn" href="#ai-search">浏览 AI 应用</a>
          </div>
        </div>

        <aside class="radar-card" aria-label="AI 分类雷达与四维立方体">
          <div class="radar-layer">
            <div class="radar-orbit orbit-one"></div>
            <div class="radar-orbit orbit-two"></div>
            <div class="radar-core">NAV</div>
            <span class="node node-a">Model</span>
            <span class="node node-b">Tool</span>
            <span class="node node-c">Site</span>
            <span class="node node-d">Fav</span>
          </div>

          <div class="hypercube-stage cube-stage" aria-hidden="true">
            <div class="single-cube-scene">
              <div class="axis-cube">
                <span class="cube-face cube-front">AI</span>
                <span class="cube-face cube-back">NAV</span>
                <span class="cube-face cube-right">LLM</span>
                <span class="cube-face cube-left">API</span>
                <span class="cube-face cube-top">CODE</span>
                <span class="cube-face cube-bottom">TOOL</span>
              </div>
            </div>
            <div class="cube-shadow"></div>
            <div class="cube-label">3D CUBE</div>
          </div>
        </aside>
      </div>

      <div class="stats-strip">
        <article v-for="item in stats" :key="item.label">
          <strong>{{ item.value }}</strong>
          <span>{{ item.label }}</span>
        </article>
      </div>
    </section>

    <!-- Model Categories -->
    <section v-for="category in modelCategories" :id="category.id" :key="category.id" class="section-block model-section">
      <SectionHeading
        :title="category.title"
        :eyebrow="category.eyebrow"
        :description="category.description"
      />
      <ModelGrid :models="category.models" />
    </section>

    <!-- Tool Categories -->
    <section v-for="category in toolCategories" :id="category.id" :key="category.id" class="section-block category-section">
      <SectionHeading
        title="AI 应用分类"
        :eyebrow="category.title"
        :description="category.description"
      />
      <SiteGrid :sites="category.sites" />
    </section>

    <!-- AI Usage Sections -->
    <section v-for="section in aiUsageSections" :id="section.id" :key="section.id" class="section-block category-section usage-section">
      <SectionHeading
        title="AI 使用"
        :eyebrow="section.title"
        :description="section.description"
      />
      <SiteGrid :sites="section.sites" />
    </section>

    <!-- Bookmark Sections -->
    <section v-for="section in bookmarkSections" :id="section.id" :key="section.id" class="section-block bookmark-panel">
      <SectionHeading
        :title="section.title"
        :eyebrow="section.eyebrow"
        :badge="section.badge"
        badge-type="warm"
      />
      <p class="bookmark-intro">{{ section.description }}</p>
      <BookmarkList :tools="section.tools" />
    </section>
  </DefaultLayout>
</template>
