<script setup>
import BlankLayout from '@/layouts/BlankLayout.vue'
</script>

<template>
  <BlankLayout>

    <div class="page-container">
      <div class="about-hero">
        <h1>关于 AI Atlas</h1>
        <p class="tagline">您的个人 AI 导航中心</p>
      </div>

      <section class="info-section">
        <h2>📖 项目简介</h2>
        <p>
          AI Atlas 是一个精心策划的 AI 工具和资源导航网站，旨在帮助用户快速发现和访问优质的 AI 服务。
          我们优先收录海外主流模型（如 ChatGPT、Claude、Gemini），同时也包含国内高频使用的 AI 入口
          （如 DeepSeek、通义千问、腾讯元宝等）。
        </p>
      </section>

      <section class="info-section">
        <h2>✨ 核心特性</h2>
        <ul class="features-list">
          <li>
            <strong>精选收录</strong>
            <span>严格筛选高质量的 AI 工具和服务</span>
          </li>
          <li>
            <strong>分类清晰</strong>
            <span>按模型、应用、使用场景等多维度分类</span>
          </li>
          <li>
            <strong>快速访问</strong>
            <span>一键直达目标网站，提升工作效率</span>
          </li>
          <li>
            <strong>持续更新</strong>
            <span>定期跟进 AI 领域最新动态</span>
          </li>
          <li>
            <strong>个性化体验</strong>
            <span>支持收藏、自定义设置等功能</span>
          </li>
        </ul>
      </section>

      <section class="info-section">
        <h2>🛠️ 技术栈</h2>
        <div class="tech-stack">
          <span class="tech-badge">Vue 3</span>
          <span class="tech-badge">Vite</span>
          <span class="tech-badge">Vue Router 4</span>
          <span class="tech-badge">Pinia</span>
          <span class="tech-badge">Composition API</span>
        </div>
      </section>

      <section class="info-section">
        <h2>📊 数据统计</h2>
        <div class="stats-grid">
          <div class="stat-item">
            <strong>45+</strong>
            <span>AI 应用</span>
          </div>
          <div class="stat-item">
            <strong>24+</strong>
            <span>模型入口</span>
          </div>
          <div class="stat-item">
            <strong>6</strong>
            <span>分类板块</span>
          </div>
          <div class="stat-item">
            <strong>∞</strong>
            <span>持续更新</span>
          </div>
        </div>
      </section>

      <section class="info-section">
        <h2>🤝 参与贡献</h2>
        <p>
          如果您发现优秀的 AI 工具或有任何建议，欢迎通过以下方式联系我们：
        </p>
        <div class="contact-links">
          <a href="#" class="contact-btn">提交工具</a>
          <a href="#" class="contact-btn secondary">反馈问题</a>
          <a href="#" class="contact-btn secondary">合作洽谈</a>
        </div>
      </section>

      <section class="info-section">
        <h2>📜 版本历史</h2>
        <div class="version-history">
          <div class="version-item">
            <strong>v0.1.0</strong>
            <span>初始版本发布</span>
            <small>2026-06-15</small>
          </div>
        </div>
      </section>

      <footer class="about-footer">
        <p>© 2026 AI Atlas. Made with ❤️ for AI enthusiasts.</p>
        <router-link to="/settings" class="footer-link">前往设置 →</router-link>
      </footer>
    </div>
  </BlankLayout>
</template>

<style scoped>
.page-container {
  padding: 2rem;
  max-width: 900px;
  margin: 0 auto;
}

.about-hero {
  text-align: center;
  padding: 3rem 0;
  margin-bottom: 3rem;
  border-bottom: 1px solid rgba(255, 255, 255, 0.1);
}

.about-hero h1 {
  font-size: 3rem;
  margin-bottom: 1rem;
  background: linear-gradient(135deg, #4facfe 0%, #00f2fe 100%);
  -webkit-background-clip: text;
  -webkit-text-fill-color: transparent;
  background-clip: text;
}

.tagline {
  font-size: 1.25rem;
  color: #8b92a8;
}

.info-section {
  margin-bottom: 3rem;
  padding: 2rem;
  background: rgba(255, 255, 255, 0.05);
  border-radius: 12px;
  border: 1px solid rgba(255, 255, 255, 0.1);
}

.info-section h2 {
  font-size: 1.5rem;
  color: #fff;
  margin-bottom: 1.5rem;
}

.info-section p {
  color: #b0b8d1;
  line-height: 1.8;
  font-size: 1rem;
}

.features-list {
  list-style: none;
  padding: 0;
  display: grid;
  gap: 1.5rem;
}

.features-list li {
  display: flex;
  flex-direction: column;
  gap: 0.5rem;
  padding: 1rem;
  background: rgba(255, 255, 255, 0.03);
  border-radius: 8px;
}

.features-list strong {
  color: #4facfe;
  font-size: 1.1rem;
}

.features-list span {
  color: #8b92a8;
  font-size: 0.9rem;
}

.tech-stack {
  display: flex;
  flex-wrap: wrap;
  gap: 0.75rem;
}

.tech-badge {
  padding: 0.5rem 1rem;
  background: rgba(79, 172, 254, 0.2);
  color: #4facfe;
  border-radius: 6px;
  font-size: 0.875rem;
  font-weight: 500;
}

.stats-grid {
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(150px, 1fr));
  gap: 1.5rem;
}

.stat-item {
  text-align: center;
  padding: 1.5rem;
  background: rgba(255, 255, 255, 0.03);
  border-radius: 8px;
}

.stat-item strong {
  display: block;
  font-size: 2rem;
  color: #4facfe;
  margin-bottom: 0.5rem;
}

.stat-item span {
  color: #8b92a8;
  font-size: 0.9rem;
}

.contact-links {
  display: flex;
  gap: 1rem;
  margin-top: 1.5rem;
  flex-wrap: wrap;
}

.contact-btn {
  padding: 0.75rem 1.5rem;
  background: linear-gradient(135deg, #4facfe 0%, #00f2fe 100%);
  color: #fff;
  text-decoration: none;
  border-radius: 8px;
  font-weight: 500;
  transition: all 0.3s ease;
}

.contact-btn:hover {
  transform: translateY(-2px);
  box-shadow: 0 4px 12px rgba(79, 172, 254, 0.3);
}

.contact-btn.secondary {
  background: rgba(255, 255, 255, 0.1);
}

.contact-btn.secondary:hover {
  background: rgba(255, 255, 255, 0.2);
}

.version-history {
  display: flex;
  flex-direction: column;
  gap: 1rem;
}

.version-item {
  display: flex;
  align-items: center;
  gap: 1rem;
  padding: 1rem;
  background: rgba(255, 255, 255, 0.03);
  border-radius: 8px;
}

.version-item strong {
  color: #4facfe;
  min-width: 80px;
}

.version-item span {
  color: #b0b8d1;
  flex: 1;
}

.version-item small {
  color: #6b7280;
  font-size: 0.75rem;
}

.about-footer {
  text-align: center;
  padding: 2rem;
  border-top: 1px solid rgba(255, 255, 255, 0.1);
  margin-top: 3rem;
}

.about-footer p {
  color: #8b92a8;
  margin-bottom: 1rem;
}

.footer-link {
  color: #4facfe;
  text-decoration: none;
  font-weight: 500;
  transition: all 0.3s ease;
}

.footer-link:hover {
  color: #00f2fe;
}
</style>
