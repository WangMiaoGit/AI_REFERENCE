# 项目目录结构说明

## 📁 目录结构

```
src/
├── api/                    # API 接口管理
│   └── (待添加)
├── assets/                 # 静态资源文件
│   ├── images/            # 图片资源
│   ├── fonts/             # 字体文件
│   └── styles/            # 全局样式
├── components/             # 公共组件
│   ├── SidebarNav.vue     # 侧边栏导航组件
│   ├── SectionHeading.vue # 区块标题组件
│   ├── ModelGrid.vue      # 模型网格组件
│   ├── SiteGrid.vue       # 网站网格组件
│   └── BookmarkList.vue   # 书签列表组件
├── composables/            # 组合式函数（Composition API）
│   └── index.js           # 通用 composable 函数
├── config/                 # 配置文件
│   └── navigation.js      # 导航配置数据
├── layouts/                # 布局组件
│   └── DefaultLayout.vue  # 默认布局（包含侧边栏）
├── pages/                  # 页面组件
│   └── HomePage.vue       # 首页
├── router/                 # 路由配置
│   └── index.js           # 路由定义
├── stores/                 # Pinia 状态管理
│   └── app.js             # 应用全局状态
├── utils/                  # 工具函数
│   └── helpers.js         # 通用工具函数
├── App.vue                 # 根组件
├── main.js                 # 应用入口
└── style.css               # 全局样式
```

## 📋 目录说明

### `api/` - API 接口管理
用于存放所有后端 API 请求相关的代码，便于统一管理和维护。

**建议结构：**
```
api/
├── request.js      # axios 实例配置
├── user.js         # 用户相关接口
├── model.js        # 模型相关接口
└── ...
```

### `assets/` - 静态资源
存放项目中使用的静态资源文件，如图片、字体、样式等。

### `components/` - 公共组件
存放可复用的 Vue 组件，这些组件可以在多个页面中使用。

**命名规范：**
- 使用 PascalCase 命名
- 组件名应该清晰表达其功能
- 每个组件单独一个文件

### `composables/` - 组合式函数
存放 Vue 3 Composition API 的组合式函数，用于封装可复用的逻辑。

**常用 composables：**
- `useScrollTo` - 滚动到指定元素
- `useWindowSize` - 响应式窗口尺寸
- `useCopyToClipboard` - 复制到剪贴板
- `useLoading` - 加载状态管理

### `config/` - 配置文件
存放项目的配置数据，如导航菜单、常量等。

### `layouts/` - 布局组件
存放页面布局组件，用于定义页面的整体结构。

**常见布局：**
- `DefaultLayout` - 默认布局（带侧边栏）
- `BlankLayout` - 空白布局（无侧边栏）
- `AuthLayout` - 认证布局（登录/注册）

### `pages/` - 页面组件
存放页面级别的组件，每个页面对应一个路由。

**命名规范：**
- 使用 PascalCase 命名
- 以 Page 结尾（可选）
- 例如：`HomePage.vue`, `AboutPage.vue`

### `router/` - 路由配置
Vue Router 的路由配置文件。

**功能：**
- 定义路由映射
- 配置路由守卫
- 设置滚动行为

### `stores/` - 状态管理
Pinia store 文件，用于全局状态管理。

**Store 示例：**
- `app.js` - 应用级别的状态（主题、侧边栏等）
- `user.js` - 用户信息
- `models.js` - 模型数据

### `utils/` - 工具函数
存放通用的工具函数，不依赖 Vue 的纯 JavaScript 函数。

**常用工具：**
- `formatDate` - 日期格式化
- `debounce` - 防抖函数
- `throttle` - 节流函数
- `deepClone` - 深拷贝
- `storage` - 本地存储封装

## 🎯 最佳实践

### 1. 组件拆分原则
- **单一职责**：每个组件只负责一个功能
- **可复用性**：提取通用逻辑到 composables 或 utils
- **粒度适中**：不要过度拆分，保持可读性

### 2. 命名规范
- **组件**：PascalCase（如 `ModelCard.vue`）
- **文件**：kebab-case 或 PascalCase（保持一致）
- **变量/函数**：camelCase
- **常量**：UPPER_SNAKE_CASE

### 3. 导入路径别名
在 `vite.config.js` 中配置了 `@` 别名指向 `src` 目录：

```javascript
import SidebarNav from '@/components/SidebarNav.vue'
import { useAppStore } from '@/stores/app'
```

### 4. 状态管理
- **局部状态**：使用 `ref`、`reactive` 在组件内管理
- **共享状态**：使用 Pinia store
- **临时状态**：考虑使用 composables

### 5. 路由设计
- 每个页面对应一个路由
- 使用懒加载提高性能
- 合理配置路由守卫

## 🚀 扩展建议

### 添加新功能时的步骤：

1. **创建页面**：在 `pages/` 下创建新页面组件
2. **配置路由**：在 `router/index.js` 中添加路由
3. **创建组件**：如有需要，在 `components/` 中创建可复用组件
4. **添加状态**：如需全局状态，在 `stores/` 中创建 store
5. **添加工具**：如需工具函数，在 `utils/` 中添加
6. **添加 API**：如需接口调用，在 `api/` 中创建

## 📝 注意事项

1. **保持目录整洁**：定期清理未使用的文件和代码
2. **注释清晰**：为复杂逻辑添加注释
3. **类型安全**：考虑使用 TypeScript 提升代码质量
4. **性能优化**：合理使用懒加载、缓存等优化手段
