<script setup>
import BlankLayout from '@/layouts/BlankLayout.vue'
import { useAppStore } from '@/stores/app'
import { ref } from 'vue'

const appStore = useAppStore()

// 设置项
const settings = ref({
  theme: 'dark',
  sidebarOpen: true,
  language: 'zh-CN',
  fontSize: 'medium',
  animations: true,
})

const updateSetting = (key, value) => {
  settings.value[key] = value
  // 这里可以添加持久化逻辑
}
</script>

<template>
  <BlankLayout>

    <div class="page-container">
      <div class="page-header">
        <h1>设置</h1>
        <p class="subtitle">自定义您的使用体验</p>
      </div>

      <div class="settings-sections">
        <section class="settings-card">
          <h2>🎨 外观设置</h2>
          
          <div class="setting-item">
            <label>主题模式</label>
            <select v-model="settings.theme" @change="updateSetting('theme', $event.target.value)">
              <option value="light">浅色模式</option>
              <option value="dark">深色模式</option>
              <option value="auto">跟随系统</option>
            </select>
          </div>

          <div class="setting-item">
            <label>字体大小</label>
            <select v-model="settings.fontSize" @change="updateSetting('fontSize', $event.target.value)">
              <option value="small">小</option>
              <option value="medium">中</option>
              <option value="large">大</option>
            </select>
          </div>

          <div class="setting-item">
            <label>动画效果</label>
            <label class="switch">
              <input type="checkbox" v-model="settings.animations" @change="updateSetting('animations', $event.target.checked)">
              <span class="slider"></span>
            </label>
          </div>
        </section>

        <section class="settings-card">
          <h2>🌐 语言与区域</h2>
          
          <div class="setting-item">
            <label>界面语言</label>
            <select v-model="settings.language" @change="updateSetting('language', $event.target.value)">
              <option value="zh-CN">简体中文</option>
              <option value="en-US">English</option>
              <option value="ja-JP">日本語</option>
            </select>
          </div>
        </section>

        <section class="settings-card">
          <h2>⚙️ 功能设置</h2>
          
          <div class="setting-item">
            <label>侧边栏默认展开</label>
            <label class="switch">
              <input type="checkbox" v-model="settings.sidebarOpen" @change="updateSetting('sidebarOpen', $event.target.checked)">
              <span class="slider"></span>
            </label>
          </div>

          <div class="setting-item">
            <label>显示统计信息</label>
            <label class="switch">
              <input type="checkbox" checked disabled>
              <span class="slider"></span>
            </label>
          </div>
        </section>

        <section class="settings-card">
          <h2>💾 数据管理</h2>
          
          <div class="setting-actions">
            <button class="action-btn secondary">导出配置</button>
            <button class="action-btn secondary">导入配置</button>
            <button class="action-btn danger">清除缓存</button>
          </div>
        </section>

        <section class="settings-card">
          <h2>ℹ️ 关于</h2>
          <p class="about-info">AI Atlas v0.1.0</p>
          <p class="about-info">© 2026 AI Atlas. All rights reserved.</p>
          <router-link to="/about" class="link-btn">查看项目详情 →</router-link>
        </section>
      </div>
    </div>
  </BlankLayout>
</template>

<style scoped>
.page-container {
  padding: 2rem;
  max-width: 800px;
  margin: 0 auto;
}

.page-header {
  text-align: center;
  margin-bottom: 3rem;
}

.page-header h1 {
  font-size: 2.5rem;
  margin-bottom: 0.5rem;
  background: linear-gradient(135deg, #4facfe 0%, #00f2fe 100%);
  -webkit-background-clip: text;
  -webkit-text-fill-color: transparent;
  background-clip: text;
}

.subtitle {
  color: #8b92a8;
  font-size: 1.1rem;
}

.settings-sections {
  display: flex;
  flex-direction: column;
  gap: 2rem;
}

.settings-card {
  background: rgba(255, 255, 255, 0.05);
  border-radius: 12px;
  padding: 2rem;
  border: 1px solid rgba(255, 255, 255, 0.1);
}

.settings-card h2 {
  font-size: 1.25rem;
  color: #fff;
  margin-bottom: 1.5rem;
  padding-bottom: 1rem;
  border-bottom: 1px solid rgba(255, 255, 255, 0.1);
}

.setting-item {
  display: flex;
  justify-content: space-between;
  align-items: center;
  padding: 1rem 0;
  border-bottom: 1px solid rgba(255, 255, 255, 0.05);
}

.setting-item:last-child {
  border-bottom: none;
}

.setting-item label:first-child {
  color: #b0b8d1;
  font-weight: 500;
}

.setting-item select {
  background: rgba(255, 255, 255, 0.1);
  border: 1px solid rgba(255, 255, 255, 0.2);
  color: #fff;
  padding: 0.5rem 1rem;
  border-radius: 6px;
  cursor: pointer;
  outline: none;
  transition: all 0.3s ease;
}

.setting-item select:hover {
  border-color: #4facfe;
}

/* Switch Toggle */
.switch {
  position: relative;
  display: inline-block;
  width: 50px;
  height: 24px;
}

.switch input {
  opacity: 0;
  width: 0;
  height: 0;
}

.slider {
  position: absolute;
  cursor: pointer;
  top: 0;
  left: 0;
  right: 0;
  bottom: 0;
  background-color: rgba(255, 255, 255, 0.2);
  transition: 0.3s;
  border-radius: 24px;
}

.slider:before {
  position: absolute;
  content: "";
  height: 18px;
  width: 18px;
  left: 3px;
  bottom: 3px;
  background-color: white;
  transition: 0.3s;
  border-radius: 50%;
}

input:checked + .slider {
  background: linear-gradient(135deg, #4facfe 0%, #00f2fe 100%);
}

input:checked + .slider:before {
  transform: translateX(26px);
}

.setting-actions {
  display: flex;
  gap: 1rem;
  flex-wrap: wrap;
}

.action-btn {
  padding: 0.75rem 1.5rem;
  border: none;
  border-radius: 8px;
  font-weight: 500;
  cursor: pointer;
  transition: all 0.3s ease;
}

.action-btn.secondary {
  background: rgba(255, 255, 255, 0.1);
  color: #fff;
}

.action-btn.secondary:hover {
  background: rgba(255, 255, 255, 0.2);
}

.action-btn.danger {
  background: rgba(245, 87, 108, 0.2);
  color: #f5576c;
}

.action-btn.danger:hover {
  background: rgba(245, 87, 108, 0.3);
}

.about-info {
  color: #8b92a8;
  margin-bottom: 0.5rem;
}

.link-btn {
  display: inline-block;
  margin-top: 1rem;
  color: #4facfe;
  text-decoration: none;
  font-weight: 500;
  transition: all 0.3s ease;
}

.link-btn:hover {
  color: #00f2fe;
}
</style>
