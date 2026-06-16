# AI Atlas

一个基于 Vue 3 + Vite 的 AI 聚合导航网站，用于收录国内外优秀 AI 模型、产品和工具网站。

## 开发

```bash
npm install
npm run dev
```

## 构建

```bash
npm run build
npm run preview
```

## 配置导航数据

所有菜单、模型、AI 应用、AI 使用、工具收藏数据都在 `src/config/navigation.js` 中维护。

常见修改：

- 左侧菜单：修改 `sidebarGroups`
- 模型分类：修改 `modelCategories`
- AI 应用分类：修改 `toolCategories`
- AI 使用分类：修改 `aiUsageSections`
- 工具/效率/设计收藏：修改 `bookmarkSections`
- 首页统计：修改 `stats`