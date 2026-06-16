<script setup>
import BlankLayout from '@/layouts/BlankLayout.vue'
import FavoriteDialog from '@/components/FavoriteDialog.vue'
import { ref, onMounted } from 'vue'
import { userFavorites } from '@/config/favorites'

// 收藏数据（从配置文件加载）
const favorites = ref([...userFavorites])

// 调试：打印初始数据
console.log('初始收藏数据:', favorites.value)

// 弹窗状态
const showDialog = ref(false)
const editingItem = ref(null)

// 添加收藏
const addFavorite = () => {
  editingItem.value = null
  showDialog.value = true
}

// 编辑收藏
const editFavorite = (item) => {
  editingItem.value = { ...item }
  showDialog.value = true
}

// 删除收藏
const removeFavorite = (id) => {
  if (confirm('确定要删除这个收藏吗？')) {
    favorites.value = favorites.value.filter(item => item.id !== id)
    saveFavorites()
  }
}

// 清空所有收藏
const clearAllFavorites = () => {
  if (confirm('确定要清空所有收藏吗？')) {
    favorites.value = []
    saveFavorites()
  }
}

// 提交表单（添加或编辑）
const handleSubmit = (data) => {
  if (editingItem.value) {
    // 编辑模式：更新现有项
    const index = favorites.value.findIndex(item => item.id === data.id)
    if (index !== -1) {
      favorites.value[index] = data
    }
  } else {
    // 添加模式：新增项
    favorites.value.push(data)
  }
  
  saveFavorites()
}

// 保存收藏到配置文件
const saveFavorites = () => {
  // 在实际项目中，这里应该调用 API 保存到后端或本地存储
  // 由于是静态文件，我们使用 localStorage 作为演示
  localStorage.setItem('userFavorites', JSON.stringify(favorites.value))
  console.log('收藏已保存:', favorites.value)
}

// 页面加载时从 localStorage 恢复数据
onMounted(() => {
  const saved = localStorage.getItem('userFavorites')
  console.log('localStorage 中的收藏数据:', saved)
  
  if (saved) {
    try {
      const parsed = JSON.parse(saved)
      // 只有当 localStorage 中有数据时才覆盖
      if (Array.isArray(parsed) && parsed.length > 0) {
        favorites.value = parsed
        console.log('从 localStorage 加载的数据:', favorites.value)
      } else {
        console.log('localStorage 为空或无效，使用默认配置')
      }
    } catch (e) {
      console.error('加载收藏数据失败:', e)
    }
  } else {
    console.log('localStorage 中无数据，使用默认配置')
  }
  
  console.log('最终收藏数据:', favorites.value)
})
</script>

<template>
  <BlankLayout>

    <div class="page-container">
      <div class="page-header">
        <h1>我的收藏</h1>
        <p class="subtitle">管理您收藏的 AI 工具和服务</p>
        <div class="header-actions">
          <button @click="addFavorite" class="add-btn">
            <span class="icon">+</span> 添加收藏
          </button>
          <button v-if="favorites.length > 0" @click="clearAllFavorites" class="clear-btn">
            清空全部
          </button>
        </div>
      </div>

      <div v-if="favorites.length === 0" class="empty-state">
        <div class="empty-icon">⭐</div>
        <h3>暂无收藏</h3>
        <p>浏览 AI Atlas 并收藏您喜欢的工具吧！</p>
        <router-link to="/" class="back-btn">返回首页</router-link>
      </div>

      <div v-else class="favorites-grid">
        <article v-for="item in favorites" :key="item.id" class="favorite-card">
          <div class="card-content">
            <div class="category-tag">{{ item.category }}</div>
            <h3>{{ item.name }}</h3>
            <a :href="item.url" target="_blank" rel="noreferrer" class="link-text">
              {{ item.url }}
            </a>
            <p v-if="item.description" class="description">{{ item.description }}</p>
            <p class="added-date">添加于：{{ item.addedAt }}</p>
          </div>
          <div class="card-actions">
            <a :href="item.url" target="_blank" rel="noreferrer" class="action-btn primary">
              访问
            </a>
            <button @click="editFavorite(item)" class="action-btn secondary">
              编辑
            </button>
            <button @click="removeFavorite(item.id)" class="action-btn danger">
              删除
            </button>
          </div>
        </article>
      </div>
    </div>

    <!-- 添加/编辑收藏弹窗 -->
    <FavoriteDialog
      v-model="showDialog"
      :initial-data="editingItem"
      @submit="handleSubmit"
    />
  </BlankLayout>
</template>

<style scoped>
.page-container {
  padding: 2rem;
  max-width: 1200px;
  margin: 0 auto;
}

.page-header {
  display: flex;
  justify-content: space-between;
  align-items: center;
  margin-bottom: 3rem;
}

.page-header h1 {
  font-size: 2.5rem;
  background: linear-gradient(135deg, #4facfe 0%, #00f2fe 100%);
  -webkit-background-clip: text;
  -webkit-text-fill-color: transparent;
  background-clip: text;
}

.subtitle {
  color: #8b92a8;
  font-size: 1.1rem;
}

.header-actions {
  display: flex;
  gap: 1rem;
}

.add-btn {
  padding: 0.75rem 1.5rem;
  background: linear-gradient(135deg, #4facfe 0%, #00f2fe 100%);
  border: none;
  color: #fff;
  border-radius: 8px;
  cursor: pointer;
  transition: all 0.3s ease;
  font-weight: 500;
  display: flex;
  align-items: center;
  gap: 0.5rem;
}

.add-btn:hover {
  transform: translateY(-2px);
  box-shadow: 0 4px 12px rgba(79, 172, 254, 0.3);
}

.add-btn .icon {
  font-size: 1.25rem;
  font-weight: bold;
}

.clear-btn {
  padding: 0.75rem 1.5rem;
  background: rgba(245, 87, 108, 0.2);
  border: 1px solid rgba(245, 87, 108, 0.3);
  color: #f5576c;
  border-radius: 8px;
  cursor: pointer;
  transition: all 0.3s ease;
}

.clear-btn:hover {
  background: rgba(245, 87, 108, 0.3);
}

.empty-state {
  text-align: center;
  padding: 4rem 2rem;
  background: rgba(255, 255, 255, 0.05);
  border-radius: 12px;
  border: 1px solid rgba(255, 255, 255, 0.1);
}

.empty-icon {
  font-size: 4rem;
  margin-bottom: 1rem;
}

.empty-state h3 {
  font-size: 1.5rem;
  color: #fff;
  margin-bottom: 0.5rem;
}

.empty-state p {
  color: #8b92a8;
  margin-bottom: 2rem;
}

.back-btn {
  display: inline-block;
  padding: 0.75rem 2rem;
  background: linear-gradient(135deg, #4facfe 0%, #00f2fe 100%);
  color: #fff;
  text-decoration: none;
  border-radius: 8px;
  font-weight: 500;
  transition: all 0.3s ease;
}

.back-btn:hover {
  transform: translateY(-2px);
  box-shadow: 0 4px 12px rgba(79, 172, 254, 0.3);
}

.favorites-grid {
  display: grid;
  grid-template-columns: repeat(auto-fill, minmax(300px, 1fr));
  gap: 1.5rem;
}

.favorite-card {
  background: rgba(255, 255, 255, 0.05);
  border: 1px solid rgba(255, 255, 255, 0.1);
  border-radius: 12px;
  padding: 1.5rem;
  display: flex;
  flex-direction: column;
  justify-content: space-between;
  transition: all 0.3s ease;
}

.favorite-card:hover {
  border-color: rgba(79, 172, 254, 0.3);
  transform: translateY(-4px);
  box-shadow: 0 8px 24px rgba(0, 0, 0, 0.2);
}

.card-content {
  margin-bottom: 1.5rem;
}

.category-tag {
  display: inline-block;
  padding: 0.25rem 0.75rem;
  background: rgba(79, 172, 254, 0.2);
  color: #4facfe;
  border-radius: 4px;
  font-size: 0.75rem;
  font-weight: 500;
  margin-bottom: 0.75rem;
}

.favorite-card h3 {
  font-size: 1.25rem;
  color: #fff;
  margin-bottom: 0.5rem;
}

.link-text {
  display: block;
  color: #8b92a8;
  font-size: 0.875rem;
  text-decoration: none;
  margin-bottom: 0.75rem;
  word-break: break-all;
}

.link-text:hover {
  color: #4facfe;
}

.added-date {
  color: #6b7280;
  font-size: 0.75rem;
}

.card-actions {
  display: flex;
  gap: 0.75rem;
}

.action-btn {
  flex: 1;
  padding: 0.5rem 1rem;
  border: none;
  border-radius: 6px;
  font-weight: 500;
  cursor: pointer;
  text-decoration: none;
  text-align: center;
  transition: all 0.3s ease;
}

.action-btn.primary {
  background: linear-gradient(135deg, #4facfe 0%, #00f2fe 100%);
  color: #fff;
}

.action-btn.primary:hover {
  opacity: 0.9;
}

.action-btn.danger {
  background: rgba(245, 87, 108, 0.2);
  color: #f5576c;
}

.action-btn.danger:hover {
  background: rgba(245, 87, 108, 0.3);
}

.action-btn.secondary {
  background: rgba(255, 255, 255, 0.1);
  color: #8b92a8;
}

.action-btn.secondary:hover {
  background: rgba(255, 255, 255, 0.15);
  color: #fff;
}

.description {
  color: #8b92a8;
  font-size: 0.875rem;
  line-height: 1.5;
  margin-bottom: 0.75rem;
}
</style>
