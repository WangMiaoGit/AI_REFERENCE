# 路由布局调整说明

## 📋 修改内容

### 1. 路由配置调整

#### 使用 Hash 模式
- **之前**: `createWebHistory()` - URL 格式: `/index`
- **现在**: `createWebHashHistory()` - URL 格式: `/#/index`

#### 首页路由变更
- **之前**: 根路径 `/` 直接显示首页
- **现在**: 
  - 根路径 `/` 重定向到 `/index`
  - 首页路由为 `/index`
  - URL 显示为: `http://localhost:5174/#/index`

#### 新增路由
```javascript
{
  path: '/',
  redirect: '/index', // 根路径重定向
},
{
  path: '/index',
  name: 'Home',
  component: () => import('../pages/HomePage.vue'),
  meta: { title: '首页' },
}
```

### 2. 布局结构调整

#### 创建两种布局

**DefaultLayout（带侧边栏）**
- 位置: `src/layouts/DefaultLayout.vue`
- 特点: 
  - ✅ 包含左侧导航栏
  - ✅ 包含顶部导航栏
  - ✅ 用于首页 `/#/index`
- 适用页面: 只有 HomePage

**BlankLayout（空白布局）**
- 位置: `src/layouts/BlankLayout.vue`
- 特点:
  -  不包含左侧导航栏
  - ✅ 包含顶部导航栏
  - ✅ 全屏宽度显示
- 适用页面: Favorites、About、Settings

### 3. 页面布局分配

| 页面 | 路由 | 布局 | 左侧导航 | 顶部导航 |
|------|------|------|----------|----------|
| 首页 | `/#/index` | DefaultLayout | ✅ | ✅ |
| 收藏 | `/#/favorites` | BlankLayout | ❌ | ✅ |
| 关于 | `/#/about` | BlankLayout | ❌ | ✅ |
| 设置 | `/#/settings` | BlankLayout | ❌ | ✅ |

### 4. TopNavigation 组件更新

更新了导航菜单项的路径：
```javascript
const menuItems = [
  { name: '首页', path: '/index', icon: '🏠' },  // 从 '/' 改为 '/index'
  { name: '收藏', path: '/favorites', icon: '⭐' },
  { name: '关于', path: '/about', icon: '️' },
  { name: '设置', path: '/settings', icon: '⚙️' },
]
```

### 5. 样式调整

#### DefaultLayout 的顶部导航
```css
.top-header {
  position: fixed;
  top: 0;
  left: var(--sidebar-width); /* 从侧边栏右侧开始 */
  right: 0;
  z-index: 90;
}

.page-shell {
  padding-top: 80px !important; /* 为固定导航栏留出空间 */
}
```

#### BlankLayout 的顶部导航
```css
.top-header {
  position: fixed;
  top: 0;
  left: 0;    /* 从最左侧开始 */
  right: 0;
  z-index: 90;
}

.page-content {
  padding-top: 80px; /* 为固定导航栏留出空间 */
}
```

##  效果说明

### 首页 (`/#/index`)
- 显示完整的左右分栏布局
- 左侧：分类导航菜单
- 右侧：主要内容区域
- 顶部：功能导航栏（固定在侧边栏右侧）

### 功能页面 (`/#/favorites`, `/#/about`, `/#/settings`)
- 只显示顶部导航栏
- 无左侧侧边栏
- 内容区域占满整个屏幕宽度
- 顶部导航栏固定在页面顶部

## 🔗 URL 示例

```
开发环境:
- 首页: http://localhost:5174/#/index
- 收藏: http://localhost:5174/#/favorites
- 关于: http://localhost:5174/#/about
- 设置: http://localhost:5174/#/settings

生产环境:
- 首页: https://your-domain.com/#/index
- 收藏: https://your-domain.com/#/favorites
- ...
```

## ✨ 优势

1. **清晰的层级结构**: 首页作为主入口，功能页面作为独立模块
2. **更好的用户体验**: 功能页面无需侧边栏，专注当前任务
3. **灵活的扩展性**: 可以轻松添加新的功能页面
4. **SEO 友好**: Hash 模式兼容性好，无需服务器配置

## 📝 注意事项

1. **Hash 模式限制**: 
   - URL 中包含 `#` 符号
   - 某些搜索引擎可能不索引 hash 部分
   - 如需 SEO 优化，可考虑切换到 History 模式并配置服务器

2. **刷新行为**: 
   - Hash 模式下刷新页面不会丢失状态
   - 浏览器前进/后退按钮正常工作

3. **锚点链接**: 
   - 首页内的锚点链接（如 `#models`）仍然有效
   - 与路由 hash 不冲突

## 🚀 后续优化建议

1. **添加过渡动画**: 页面切换时添加平滑过渡效果
2. **加载状态**: 异步加载页面时显示 loading 状态
3. **错误处理**: 添加 404 页面和错误边界
4. **路由守卫**: 根据需要添加登录验证等守卫逻辑
5. **元信息管理**: 为每个页面添加更详细的 meta 信息（description、keywords 等）
