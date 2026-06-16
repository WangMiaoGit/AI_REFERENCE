<script setup>
import BlankLayout from '@/layouts/BlankLayout.vue'
import { useRouter, useRoute } from 'vue-router'

const router = useRouter()
const route = useRoute()

// 测试卡片列表 —— 每张卡片对应一个子路由
const testCards = [
  {
    id: 'ai-compare',
    name: 'AI 对比',
    icon: '⬡',
    route: '/test/ai-compare',
    description: '六边形雷达图对比 ChatGPT / Claude / Gemini 三大模型核心能力',
    badge: 'NEW',
  },
]

const isActive = (routePath) => route.path === routePath

const goToCard = (routePath) => {
  router.push(routePath)
}
</script>

<template>
  <BlankLayout>
    <div class="test-layout">
      <!-- 左侧卡片列表 -->
      <aside class="test-sidebar">
        <div class="sidebar-header">
          <span class="sidebar-icon">⚗</span>
          <h2>个人测试</h2>
        </div>
        <p class="sidebar-desc">独立功能实验室，每张卡片对应一个测试工具。</p>

        <div class="card-list">
          <div
            v-for="card in testCards"
            :key="card.id"
            :class="['test-card', { active: isActive(card.route) }]"
            @click="goToCard(card.route)"
          >
            <div class="card-icon-wrap">
              <span class="card-icon">{{ card.icon }}</span>
            </div>
            <div class="card-body">
              <div class="card-title-row">
                <span class="card-name">{{ card.name }}</span>
                <span v-if="card.badge" class="card-badge">{{ card.badge }}</span>
              </div>
              <p class="card-desc">{{ card.description }}</p>
            </div>
            <span class="card-arrow">›</span>
          </div>
        </div>

        <div class="sidebar-footer">
          <span>更多测试即将上线…</span>
        </div>
      </aside>

      <!-- 右侧内容区 -->
      <div class="test-content">
        <router-view />
      </div>
    </div>
  </BlankLayout>
</template>

<style scoped>
.test-layout {
  display: flex;
  gap: 0;
  min-height: calc(100vh - 80px);
}

/* ─── 左侧面板 ─── */
.test-sidebar {
  flex: 0 0 300px;
  display: flex;
  flex-direction: column;
  padding: 2rem 1.5rem;
  border-right: 1px solid rgba(92, 211, 255, 0.18);
  background:
    linear-gradient(180deg, rgba(92, 211, 255, 0.055), rgba(124, 92, 255, 0.045)),
    rgba(4, 11, 22, 0.9);
  backdrop-filter: blur(24px);
  overflow-y: auto;
}

.sidebar-header {
  display: flex;
  align-items: center;
  gap: 0.75rem;
  margin-bottom: 0.5rem;
}

.sidebar-icon {
  display: grid;
  width: 36px;
  height: 36px;
  place-items: center;
  border-radius: 10px;
  background: linear-gradient(135deg, #5cf2d6, #5cd3ff);
  color: #030711;
  font-size: 16px;
  font-weight: 900;
  box-shadow: 0 0 20px rgba(92, 211, 255, 0.25);
}

.sidebar-header h2 {
  margin: 0;
  font-size: 1.25rem;
  color: #edf7ff;
  font-weight: 900;
  letter-spacing: 0.02em;
}

.sidebar-desc {
  margin: 0 0 1.5rem;
  color: #91a6bc;
  font-size: 0.8rem;
  line-height: 1.6;
}

/* ─── 卡片 ─── */
.card-list {
  display: flex;
  flex-direction: column;
  gap: 0.75rem;
  flex: 1;
}

.test-card {
  display: flex;
  align-items: center;
  gap: 0.875rem;
  padding: 1rem 0.875rem;
  border: 1px solid rgba(92, 211, 255, 0.14);
  border-radius: 14px;
  background:
    linear-gradient(145deg, rgba(92, 211, 255, 0.055), rgba(124, 92, 255, 0.04), rgba(92, 242, 214, 0.025)),
    rgba(5, 13, 26, 0.8);
  cursor: pointer;
  transition: all 0.22s ease;
  position: relative;
  overflow: hidden;
}

.test-card::after {
  content: '';
  position: absolute;
  inset: 0;
  pointer-events: none;
  opacity: 0;
  background: linear-gradient(110deg, transparent 0%, rgba(92, 211, 255, 0.09) 34%, rgba(124, 92, 255, 0.075) 52%, transparent 74%);
  transform: translateX(-70%);
  transition: 0.35s ease;
}

.test-card:hover {
  border-color: rgba(92, 211, 255, 0.42);
  background:
    linear-gradient(145deg, rgba(92, 211, 255, 0.1), rgba(124, 92, 255, 0.07), rgba(92, 242, 214, 0.04)),
    rgba(5, 13, 26, 0.85);
  box-shadow:
    0 0 0 1px rgba(92, 211, 255, 0.08),
    0 0 28px rgba(92, 211, 255, 0.1),
    0 16px 44px rgba(0, 0, 0, 0.24);
  transform: translateX(4px);
}

.test-card:hover::after {
  opacity: 1;
  transform: translateX(70%);
}

.test-card.active {
  border-color: rgba(92, 242, 214, 0.55);
  background:
    linear-gradient(135deg, rgba(92, 242, 214, 0.14), rgba(92, 211, 255, 0.09)),
    rgba(5, 13, 26, 0.9);
  box-shadow:
    0 0 0 1px rgba(92, 242, 214, 0.12),
    0 0 32px rgba(92, 242, 214, 0.12),
    0 16px 44px rgba(0, 0, 0, 0.3);
}

.test-card.active .card-icon-wrap {
  background: linear-gradient(135deg, #5cf2d6, #5cd3ff);
  box-shadow: 0 0 18px rgba(92, 242, 214, 0.35);
}

.card-icon-wrap {
  flex: 0 0 auto;
  display: grid;
  width: 40px;
  height: 40px;
  place-items: center;
  border-radius: 12px;
  background: rgba(92, 211, 255, 0.12);
  transition: all 0.22s ease;
}

.card-icon {
  font-size: 1.1rem;
  color: #5cf2d6;
  font-weight: 900;
}

.test-card.active .card-icon {
  color: #030711;
}

.card-body {
  flex: 1;
  min-width: 0;
}

.card-title-row {
  display: flex;
  align-items: center;
  gap: 0.5rem;
  margin-bottom: 0.25rem;
}

.card-name {
  font-size: 0.9rem;
  font-weight: 900;
  color: #edf7ff;
}

.card-badge {
  padding: 1px 6px;
  border-radius: 999px;
  font-size: 0.6rem;
  font-weight: 900;
  color: #ffd166;
  background: rgba(255, 209, 102, 0.15);
  border: 1px solid rgba(255, 209, 102, 0.3);
}

.card-desc {
  margin: 0;
  color: #91a6bc;
  font-size: 0.72rem;
  line-height: 1.5;
  white-space: nowrap;
  overflow: hidden;
  text-overflow: ellipsis;
}

.card-arrow {
  flex: 0 0 auto;
  color: #91a6bc;
  font-size: 1.1rem;
  transition: all 0.22s ease;
}

.test-card:hover .card-arrow,
.test-card.active .card-arrow {
  color: #5cf2d6;
  transform: translateX(3px);
}

/* ─── 右侧内容区 ─── */
.test-content {
  flex: 1;
  overflow-y: auto;
  padding: 2rem 2.5rem;
  background: rgba(5, 13, 26, 0.4);
}

/* ─── 底部 ─── */
.sidebar-footer {
  margin-top: auto;
  padding-top: 1.5rem;
  border-top: 1px solid rgba(92, 211, 255, 0.1);
  color: #91a6bc;
  font-size: 0.72rem;
  text-align: center;
}

/* ─── 响应式 ─── */
@media (max-width: 768px) {
  .test-layout {
    flex-direction: column;
  }

  .test-sidebar {
    flex: 0 0 auto;
    border-right: none;
    border-bottom: 1px solid rgba(92, 211, 255, 0.18);
    max-height: 220px;
    padding: 1.25rem 1rem;
  }

  .card-list {
    flex-direction: row;
    overflow-x: auto;
    gap: 0.625rem;
  }

  .test-card {
    min-width: 200px;
    flex: 0 0 auto;
  }

  .test-content {
    padding: 1.5rem 1rem;
  }
}
</style>
