<script setup>
import { ref } from 'vue'
import { useRouter, useRoute } from 'vue-router'

const router = useRouter()
const route = useRoute()

// 导航菜单项
const menuItems = [
  { name: '首页', path: '/index', icon: '🏠' },
  { name: '知识库', path: '/knowledge', icon: '📚' },
  { name: '个人测试', path: '/test', icon: '⚗' },
  { name: '收藏', path: '/favorites', icon: '⭐' },
  { name: '关于', path: '/about', icon: 'ℹ️' },
  { name: '设置', path: '/settings', icon: '⚙️' },
]

const isActive = (path) => {
  // 对于“个人测试”菜单项，其子路由均以 /test 开头
  if (path === '/test') {
    return route.path.startsWith('/test')
  }
  return route.path === path
}

const navigateTo = (path) => {
  router.push(path)
}
</script>

<template>
  <nav class="top-navigation">
    <div class="nav-brand">
      <span class="brand-icon">AI</span>
      <span class="brand-text">Atlas</span>
    </div>

    <ul class="nav-menu">
      <li v-for="item in menuItems" :key="item.path" class="nav-item">
        <button
          :class="['nav-link', { active: isActive(item.path) }]"
          @click="navigateTo(item.path)"
        >
          <span class="nav-icon">{{ item.icon }}</span>
          <span class="nav-label">{{ item.name }}</span>
        </button>
      </li>
    </ul>

    <div class="nav-actions">
      <a href="#" class="action-btn secondary">
        <span>📥</span>
        <span>导入</span>
      </a>
      <a href="#" class="action-btn primary">
        <span></span>
        <span>提交</span>
      </a>
    </div>
  </nav>
</template>

<style scoped>
.top-navigation {
  display: flex;
  align-items: center;
  justify-content: space-between;
  padding: 1rem 2rem;
  background: rgba(15, 23, 42, 0.8);
  backdrop-filter: blur(10px);
  border-bottom: 1px solid rgba(255, 255, 255, 0.1);
  position: sticky;
  top: 0;
  z-index: 100;
}

.nav-brand {
  display: flex;
  align-items: center;
  gap: 0.75rem;
}

.brand-icon {
  width: 36px;
  height: 36px;
  background: linear-gradient(135deg, #4facfe 0%, #00f2fe 100%);
  border-radius: 8px;
  display: flex;
  align-items: center;
  justify-content: center;
  font-weight: bold;
  color: #fff;
  font-size: 0.875rem;
}

.brand-text {
  font-size: 1.25rem;
  font-weight: 600;
  color: #fff;
}

.nav-menu {
  display: flex;
  align-items: center;
  gap: 0.5rem;
  list-style: none;
  margin: 0;
  padding: 0;
}

.nav-item {
  position: relative;
}

.nav-link {
  display: flex;
  align-items: center;
  gap: 0.5rem;
  padding: 0.75rem 1.25rem;
  background: transparent;
  border: none;
  color: #8b92a8;
  cursor: pointer;
  border-radius: 8px;
  transition: all 0.3s ease;
  font-size: 0.9rem;
  font-weight: 500;
}

.nav-link:hover {
  background: rgba(255, 255, 255, 0.1);
  color: #fff;
}

.nav-link.active {
  background: rgba(79, 172, 254, 0.2);
  color: #4facfe;
}

.nav-link.active::after {
  content: '';
  position: absolute;
  bottom: -1rem;
  left: 50%;
  transform: translateX(-50%);
  width: 30px;
  height: 3px;
  background: linear-gradient(135deg, #4facfe 0%, #00f2fe 100%);
  border-radius: 3px;
}

.nav-icon {
  font-size: 1rem;
}

.nav-label {
  white-space: nowrap;
}

.nav-actions {
  display: flex;
  align-items: center;
  gap: 0.75rem;
}

.action-btn {
  display: flex;
  align-items: center;
  gap: 0.5rem;
  padding: 0.625rem 1.25rem;
  border: none;
  border-radius: 8px;
  text-decoration: none;
  font-weight: 500;
  font-size: 0.875rem;
  transition: all 0.3s ease;
  cursor: pointer;
}

.action-btn.secondary {
  background: rgba(255, 255, 255, 0.1);
  color: #fff;
}

.action-btn.secondary:hover {
  background: rgba(255, 255, 255, 0.2);
}

.action-btn.primary {
  background: linear-gradient(135deg, #4facfe 0%, #00f2fe 100%);
  color: #fff;
}

.action-btn.primary:hover {
  opacity: 0.9;
  transform: translateY(-1px);
  box-shadow: 0 4px 12px rgba(79, 172, 254, 0.3);
}

/* 响应式设计 */
@media (max-width: 768px) {
  .top-navigation {
    padding: 0.75rem 1rem;
  }

  .nav-label {
    display: none;
  }

  .nav-link {
    padding: 0.5rem;
  }

  .action-btn span:last-child {
    display: none;
  }

  .action-btn {
    padding: 0.5rem;
  }
}
</style>
