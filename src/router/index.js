import { createRouter, createWebHashHistory } from 'vue-router'

const routes = [
  {
    path: '/',
    redirect: '/index', // 根路径重定向到 /index
  },
  {
    path: '/index',
    name: 'Home',
    component: () => import('../pages/HomePage/index.vue'),
    meta: { title: '首页' },
  },
  {
    path: '/knowledge',
    name: 'Knowledge',
    component: () => import('../pages/KnowledgePage/index.vue'),
    meta: { title: '知识库' },
  },
  {
    path: '/knowledge/article-list',
    name: 'KnowledgeArticleList',
    component: () => import('../pages/KnowledgeArticleListPage/index.vue'),
    meta: { title: '知识库文档' },
  },
  {
    path: '/knowledge/:id',
    name: 'KnowledgeDetail',
    component: () => import('../pages/KnowledgeDetailPage/index.vue'),
    meta: { title: '知识详情' },
  },
  {
    path: '/test',
    name: 'PersonalTest',
    component: () => import('../pages/PersonalTest/index.vue'),
    redirect: '/test/ai-compare',
    meta: { title: '个人测试' },
    children: [
      {
        path: 'ai-compare',
        name: 'AiCompare',
        component: () => import('../pages/PersonalTest/AiCompare.vue'),
        meta: { title: 'AI 对比' },
      },
    ],
  },
  {
    path: '/favorites',
    name: 'Favorites',
    component: () => import('../pages/FavoritesPage/index.vue'),
    meta: { title: '我的收藏' },
  },
  {
    path: '/about',
    name: 'About',
    component: () => import('../pages/AboutPage/index.vue'),
    meta: { title: '关于' },
  },
  {
    path: '/settings',
    name: 'Settings',
    component: () => import('../pages/SettingsPage/index.vue'),
    meta: { title: '设置' },
  },
]

const router = createRouter({
  history: createWebHashHistory(), // 使用 hash 模式，URL 格式为 #/xxx
  routes,
  scrollBehavior(to, from, savedPosition) {
    // 如果有保存的位置（浏览器前进/后退），使用保存的位置
    if (savedPosition) {
      return savedPosition
    }
    // 如果路由有 hash，滚动到对应的元素
    if (to.hash) {
      return {
        el: to.hash,
        behavior: 'smooth',
      }
    }
    // 否则滚动到顶部
    return { top: 0, behavior: 'smooth' }
  },
})

// 全局前置守卫 - 设置页面标题
router.beforeEach((to, from, next) => {
  const title = to.meta.title || 'AI Atlas'
  document.title = `${title} - AI Atlas`
  next()
})

export default router
