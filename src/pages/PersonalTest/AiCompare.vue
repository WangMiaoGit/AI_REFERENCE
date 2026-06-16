<script setup>
import { computed, onMounted, ref } from 'vue'

// 六维度配置 + 六大模型评分（0-100）
// 评分参考：LMArena / LLM Leaderboard / 各厂商官方基准报告（截至 2026 Q2）
const dimensions = [
  { label: '推理能力', icon: '⊛' },
  { label: '编程能力', icon: '</>' },
  { label: '创意写作', icon: '✎' },
  { label: '多模态',   icon: '◈' },
  { label: '响应速度', icon: '' },
  { label: '知识广度', icon: '' },
]

const models = [
  {
    name: 'GPT-5.5',
    version: 'gpt-5.5 (Apr 2026)',
    maker: 'OpenAI',
    color: '#5cf2d6',
    scores: [93, 91, 93, 91, 84, 92],
    summary: '综合能力最强的闭源模型之一，创意与多模态均有突破，生态最成熟。',
  },
  {
    name: 'Claude Opus 4.7',
    version: 'claude-opus-4.7 (May 2026)',
    maker: 'Anthropic',
    color: '#a78bfa',
    scores: [96, 97, 90, 76, 80, 89],
    summary: '编程断层领先（SWE-bench/Aider 顶尖），推理与长程 Agent 任务表现卓越。',
  },
  {
    name: 'Gemini 3.1 Pro',
    version: 'gemini-3.1-pro (Feb 2026)',
    maker: 'Google',
    color: '#ffd166',
    scores: [92, 87, 84, 95, 91, 91],
    summary: '原生四模态（文本/图/音/视频）最强，2M 超长上下文，响应速度领先。',
  },
  {
    name: 'DeepSeek V4 Pro',
    version: 'deepseek-v4-pro (Apr 2026)',
    maker: 'DeepSeek',
    color: '#ff6b9d',
    scores: [95, 93, 79, 56, 74, 85],
    summary: '推理与编程逼近 Claude，性价比极高（$0.30/M），多模态仍是短板。',
  },
  {
    name: 'GLM-5.1',
    version: 'glm-5.1 (Apr 2026)',
    maker: '智谱 AI',
    color: '#38bdf8',
    scores: [84, 80, 82, 76, 80, 83],
    summary: '国产模型第一梯队，中文理解与 Agent 能力持续追赶，开源生态活跃。',
  },
  {
    name: 'Fable5',
    version: 'claude-fable-5 (Jun 2026)',
    maker: 'Anthropic',
    color: '#f59e0b',
    scores: [94, 97, 88, 82, 76, 90],
    summary: 'Anthropic最强公开模型，软件工程断层领先（SWE-Bench Pro 80.3%），长周期复杂任务表现卓越。',
  },
  {
    name: 'Mythos 5',
    version: 'claude-mythos-5 (Jun 2026)',
    maker: 'Anthropic',
    color: '#ef4444',
    scores: [98, 98, 91, 84, 78, 93],
    summary: 'Anthropic最强模型（仅对特定机构开放），比 Fable5 强 1-3%，突破所有基准测试上限。',
  },
]

// ── SVG 坐标计算 ──────────────────────────────────────
const CX = 150
const CY = 150
const R  = 110
const N  = dimensions.length
const GRID_LEVELS = [0.2, 0.4, 0.6, 0.8, 1.0]

const axisAngle = (i) => -Math.PI / 2 + (2 * Math.PI / N) * i

const pointOnAxis = (i, ratio) => ({
  x: CX + R * ratio * Math.cos(axisAngle(i)),
  y: CY + R * ratio * Math.sin(axisAngle(i)),
})

// 网格六边形（共用）
const gridPolygons = GRID_LEVELS.map((level) =>
  Array.from({ length: N }, (_, i) => pointOnAxis(i, level))
)

// 轴线终点（共用）
const axisEnds = Array.from({ length: N }, (_, i) => pointOnAxis(i, 1))

// 标签位置（共用）
const labelPositions = Array.from({ length: N }, (_, i) => pointOnAxis(i, 1.24))

// 为每个模型生成多边形顶点
const getModelPolygon = (model) =>
  model.scores.map((score, i) => pointOnAxis(i, score / 100))

// 为每个模型生成顶点圆点（含分数）
const getModelDots = (model) =>
  model.scores.map((score, i) => ({
    ...pointOnAxis(i, score / 100),
    score,
    dim: dimensions[i].label,
  }))

const toPath = (points) =>
  points.map((p, i) => `${i === 0 ? 'M' : 'L'}${p.x.toFixed(2)},${p.y.toFixed(2)}`).join(' ') + ' Z'

// 按均分排序
const sortedByAvg = computed(() =>
  [...models].sort((a, b) => getAvg(b) - getAvg(a))
)

// ECharts 实例存储
const chartRefs = ref([])

// 初始化每个模型的雷达图
onMounted(() => {
  models.forEach((model, index) => {
    const container = chartRefs.value[index]
    if (!container) return

    // 使用全局 echarts (CDN)
    const echarts = window.echarts
    if (!echarts) {
      console.error('ECharts not loaded')
      return
    }

    const chart = echarts.init(container)

    const option = {
      radar: {
        indicator: dimensions.map(d => ({ name: d.label, max: 100 })),
        center: ['50%', '50%'],
        radius: '70%',
        startAngle: 90,
        splitNumber: 5,
        shape: 'polygon',
        axisName: {
          color: '#91a6bc',
          fontSize: 13,
          fontWeight: 600,
        },
        splitArea: {
          show: false,
        },
        splitLine: {
          lineStyle: {
            color: `${model.color}30`,
            width: 1,
            type: 'dashed',
          },
        },
        axisLine: {
          lineStyle: {
            color: `${model.color}20`,
            width: 1,
          },
        },
      },
      series: [
        {
          type: 'radar',
          data: [
            {
              value: model.scores,
              name: model.name,
              areaStyle: {
                color: `${model.color}25`,
              },
              lineStyle: {
                color: model.color,
                width: 2.5,
              },
              itemStyle: {
                color: model.color,
                borderColor: '#0a1628',
                borderWidth: 1.5,
              },
              label: {
                show: true,
                formatter: '{c}',
                color: model.color,
                fontSize: 14,
                fontWeight: 900,
                position: 'top',
                distance: 5, // 增加距离，避免与维度标签重叠
              },
            },
          ],
        },
      ],
      tooltip: {
        trigger: 'item',
        backgroundColor: 'rgba(10, 22, 40, 0.9)',
        borderColor: `${model.color}60`,
        textStyle: {
          color: '#edf7ff',
          fontSize: 12,
        },
        formatter: (params) => {
          const scores = params.value
          let html = `<div style="font-weight:900;color:${model.color};margin-bottom:4px;">${params.name}</div>`
          dimensions.forEach((dim, i) => {
            html += `<div>${dim.label}: <strong>${scores[i]}</strong></div>`
          })
          return html
        },
      },
    }

    chart.setOption(option)

    // 响应式调整
    window.addEventListener('resize', () => {
      chart.resize()
    })
  })
})

// 综合均分
const getAvg = (model) => (model.scores.reduce((a, b) => a + b, 0) / model.scores.length).toFixed(1)

// 最强/最弱维度
const getBest = (model) => {
  const idx = model.scores.indexOf(Math.max(...model.scores))
  return { label: dimensions[idx].label, score: model.scores[idx] }
}
const getWeak = (model) => {
  const idx = model.scores.indexOf(Math.min(...model.scores))
  return { label: dimensions[idx].label, score: model.scores[idx] }
}
</script>

<template>
  <div class="ai-compare-page">
    <!-- 页面头部 -->
    <header class="compare-header">
      <div class="header-left">
        <span class="page-badge">AI 对比</span>
        <h1>七大 AI 模型能力对比</h1>
        <p class="header-sub">
          基于六维度评估，独立雷达图展示 <strong>GPT-5.5</strong>、<strong>Claude Opus 4.7</strong>、<strong>Gemini 3.1 Pro</strong>、<strong>DeepSeek V4 Pro</strong>、<strong>GLM-5.1</strong>、<strong>Fable5</strong> 与 <strong>Mythos 5</strong> 的核心能力差异。
        </p>
      </div>
      <div class="header-right">
        <span class="update-note">数据参考 2026 Q2 基准测试</span>
      </div>
    </header>

    <!-- 三张独立雷达图 -->
    <div class="radar-grid">
      <div
        v-for="(model, index) in models"
        :key="model.name"
        class="model-radar-card"
        :style="{ '--accent': model.color }"
      >
        <!-- 模型标题 -->
        <div class="model-header">
          <span class="model-dot" :style="{ background: model.color, boxShadow: `0 0 10px ${model.color}66` }"></span>
          <div class="model-info">
            <span class="model-name" :style="{ color: model.color }">{{ model.name }}</span>
            <span class="model-version">{{ model.version }}</span>
          </div>
          <div class="model-meta">
            <span class="model-maker">{{ model.maker }}</span>
            <span class="model-avg" :style="{ color: model.color }">{{ getAvg(model) }}</span>
          </div>
        </div>

        <!-- ECharts 六边形雷达图 -->
        <div 
          :ref="el => chartRefs[index] = el" 
          class="echarts-radar"
          :style="{ '--accent': model.color }"
        ></div>

        <!-- 能力概述 -->
        <p class="model-summary">{{ model.summary }}</p>

        <!-- 强/弱维度 -->
        <div class="strength-row">
          <span class="strength-tag best">
            最强 <em>{{ getBest(model).label }}</em> {{ getBest(model).score }}
          </span>
          <span class="strength-tag weak">
            待升 <em>{{ getWeak(model).label }}</em> {{ getWeak(model).score }}
          </span>
        </div>
      </div>
    </div>

    <!-- 评分对比表 -->
    <div class="scores-card">
      <h3>维度评分对比</h3>
      <div class="scores-table">
        <div class="table-head">
          <span class="col-dim">维度</span>
          <span v-for="m in models" :key="m.name" class="col-score" :style="{ color: m.color }">{{ m.name.split(' ')[0] }}</span>
        </div>
        <div v-for="(dim, di) in dimensions" :key="dim.label" class="table-row">
          <span class="col-dim">{{ dim.icon }} {{ dim.label }}</span>
          <span
            v-for="m in models"
            :key="m.name"
            :class="['col-score', { 'is-best': m.scores[di] === Math.max(...models.map(x => x.scores[di])) }]"
            :style="{ color: m.color }"
          >
            {{ m.scores[di] }}
          </span>
        </div>
      </div>
    </div>

    <!-- 综合排名 -->
    <div class="rank-card">
      <h3>综合均分排名</h3>
      <div
        v-for="(model, mi) in sortedByAvg"
        :key="model.name"
        class="rank-row"
      >
        <span class="rank-pos" :style="{ color: mi === 0 ? '#ffd166' : '#91a6bc' }">#{{ mi + 1 }}</span>
        <span class="rank-name" :style="{ color: model.color }">{{ model.name }}</span>
        <div class="rank-bar-wrap">
          <div
            class="rank-bar"
            :style="{
              width: getAvg(model) + '%',
              background: `linear-gradient(90deg, ${model.color}, ${model.color}88)`,
              boxShadow: `0 0 12px ${model.color}44`
            }"
          ></div>
        </div>
        <span class="rank-avg" :style="{ color: model.color }">{{ getAvg(model) }}</span>
      </div>
    </div>
  </div>
</template>

<style scoped>
.ai-compare-page {
  display: flex;
  flex-direction: column;
  gap: 2rem;
  min-height: 100%;
}

/* ─── 头部 ─── */
.compare-header {
  display: flex;
  justify-content: space-between;
  align-items: flex-end;
  gap: 2rem;
}

.page-badge {
  display: inline-block;
  padding: 3px 10px;
  border-radius: 999px;
  font-size: 0.68rem;
  font-weight: 900;
  color: #ffd166;
  border: 1px solid rgba(255, 209, 102, 0.3);
  background: rgba(255, 209, 102, 0.1);
  margin-bottom: 0.5rem;
  letter-spacing: 0.12em;
}

.compare-header h1 {
  margin: 0 0 0.375rem;
  font-size: 1.75rem;
  font-weight: 900;
  color: #edf7ff;
  letter-spacing: -0.02em;
}

.header-sub {
  margin: 0;
  color: #91a6bc;
  font-size: 0.82rem;
  line-height: 1.6;
}

.header-sub strong {
  color: #edf7ff;
  font-weight: 700;
}

.update-note {
  flex: 0 0 auto;
  padding: 6px 12px;
  border-radius: 8px;
  background: rgba(92, 211, 255, 0.06);
  border: 1px solid rgba(92, 211, 255, 0.14);
  color: #91a6bc;
  font-size: 0.72rem;
  white-space: nowrap;
}

/* ─── 雷达图网格 ─── */
.radar-grid {
  display: flex;
  flex-wrap: wrap;
  justify-content: center;
  gap: 1.5rem;
}

.radar-grid > * {
  flex: 0 1 calc((100% - 3rem) / 3);
  min-width: 280px;
}

/* ECharts 雷达图容器 */
.echarts-radar {
  width: 100%;
  height: 300px;
  margin: 1rem 0;
}

.model-radar-card {
  display: flex;
  flex-direction: column;
  align-items: center;
  padding: 1.5rem 1.25rem 1.25rem;
  border: 1px solid rgba(92, 211, 255, 0.14);
  border-radius: 20px;
  background:
    linear-gradient(145deg, rgba(92, 211, 255, 0.055), rgba(124, 92, 255, 0.04), rgba(92, 242, 214, 0.025)),
    rgba(5, 13, 26, 0.8);
  transition: border-color 0.25s ease, box-shadow 0.25s ease;
}

.model-radar-card:hover {
  border-color: color-mix(in srgb, var(--accent) 42%, transparent);
  box-shadow:
    0 0 0 1px color-mix(in srgb, var(--accent) 10%, transparent),
    0 0 32px color-mix(in srgb, var(--accent) 12%, transparent),
    0 20px 56px rgba(0, 0, 0, 0.3);
}

/* 模型头部 */
.model-header {
  display: flex;
  align-items: center;
  gap: 0.625rem;
  width: 100%;
  margin-bottom: 0.5rem;
}

.model-dot {
  flex: 0 0 auto;
  width: 10px;
  height: 10px;
  border-radius: 50%;
}

.model-info {
  flex: 1;
  min-width: 0;
}

.model-name {
  display: block;
  font-size: 0.92rem;
  font-weight: 900;
  line-height: 1.2;
}

.model-version {
  display: block;
  font-size: 0.6rem;
  color: #6b7f94;
  font-family: 'Consolas', 'Monaco', monospace;
  white-space: nowrap;
  overflow: hidden;
  text-overflow: ellipsis;
}

.model-meta {
  text-align: right;
  flex: 0 0 auto;
}

.model-maker {
  display: block;
  font-size: 0.65rem;
  color: #91a6bc;
}

.model-avg {
  display: block;
  font-size: 1.35rem;
  font-weight: 900;
  line-height: 1.1;
}

/* SVG */
.radar-svg {
  width: 100%;
  max-width: 300px;
  height: auto;
  overflow: visible;
}

.model-area {
  transition: fill-opacity 0.25s ease, stroke-width 0.25s ease;
}

.model-radar-card:hover .model-area {
  fill-opacity: 0.25;
  stroke-width: 3;
}

.model-dot {
  transition: r 0.18s ease;
}

.model-radar-card:hover .model-dot {
  r: 5;
}

.score-text {
  font-size: 10px;
  font-weight: 900;
  pointer-events: none;
}

.axis-label {
  fill: #91a6bc;
  font-size: 10px;
  font-weight: 700;
  pointer-events: none;
}

/* 概述 */
.model-summary {
  margin: 0.5rem 0 0;
  color: #91a6bc;
  font-size: 0.74rem;
  line-height: 1.6;
  text-align: center;
}

/* 强/弱标签 */
.strength-row {
  display: flex;
  gap: 0.625rem;
  margin-top: 0.75rem;
}

.strength-tag {
  display: flex;
  align-items: center;
  gap: 0.375rem;
  padding: 4px 10px;
  border-radius: 999px;
  font-size: 0.68rem;
  font-weight: 700;
  color: #91a6bc;
}

.strength-tag.best {
  background: rgba(92, 242, 214, 0.08);
  border: 1px solid rgba(92, 242, 214, 0.2);
}

.strength-tag.weak {
  background: rgba(255, 209, 102, 0.08);
  border: 1px solid rgba(255, 209, 102, 0.2);
}

.strength-tag em {
  font-style: normal;
  font-weight: 900;
}

.strength-tag.best em { color: #5cf2d6; }
.strength-tag.weak em { color: #ffd166; }

/* ─── 评分对比表 ─── */
.scores-card {
  border: 1px solid rgba(92, 211, 255, 0.14);
  border-radius: 16px;
  background:
    linear-gradient(145deg, rgba(92, 211, 255, 0.055), rgba(124, 92, 255, 0.04), rgba(92, 242, 214, 0.025)),
    rgba(5, 13, 26, 0.8);
  padding: 1.25rem 1.5rem;
}

.scores-card h3 {
  margin: 0 0 0.875rem;
  font-size: 0.78rem;
  font-weight: 900;
  color: #7df7e3;
  letter-spacing: 0.12em;
  text-transform: uppercase;
}

.scores-table {
  display: flex;
  flex-direction: column;
  gap: 0.25rem;
}

.table-head,
.table-row {
  display: grid;
  grid-template-columns: 1fr repeat(6, 54px);
  gap: 0.375rem;
  align-items: center;
  padding: 0.5rem 0;
}

.table-head {
  border-bottom: 1px solid rgba(92, 211, 255, 0.12);
  margin-bottom: 0.25rem;
}

.table-head .col-score {
  font-size: 0.65rem;
  font-weight: 900;
  text-align: right;
}

.table-head .col-dim {
  font-size: 0.72rem;
  font-weight: 900;
  color: #7df7e3;
}

.table-row {
  border-bottom: 1px solid rgba(92, 211, 255, 0.06);
}

.table-row:last-child {
  border-bottom: none;
}

.table-row .col-dim {
  font-size: 0.78rem;
  color: #91a6bc;
}

.table-row .col-score {
  font-size: 0.82rem;
  font-weight: 900;
  text-align: right;
}

.col-score.is-best {
  position: relative;
}

.col-score.is-best::after {
  content: '★';
  margin-left: 2px;
  font-size: 0.5rem;
  vertical-align: super;
}

/* ─── 综合排名 ─── */
.rank-card {
  border: 1px solid rgba(92, 211, 255, 0.14);
  border-radius: 16px;
  background:
    linear-gradient(145deg, rgba(92, 211, 255, 0.055), rgba(124, 92, 255, 0.04), rgba(92, 242, 214, 0.025)),
    rgba(5, 13, 26, 0.8);
  padding: 1.25rem 1.5rem;
}

.rank-card h3 {
  margin: 0 0 0.875rem;
  font-size: 0.78rem;
  font-weight: 900;
  color: #7df7e3;
  letter-spacing: 0.12em;
  text-transform: uppercase;
}

.rank-row {
  display: flex;
  align-items: center;
  gap: 0.75rem;
  padding: 0.5rem 0;
}

.rank-pos {
  flex: 0 0 28px;
  font-size: 0.88rem;
  font-weight: 900;
}

.rank-name {
  flex: 0 0 80px;
  font-size: 0.88rem;
  font-weight: 900;
}

.rank-bar-wrap {
  flex: 1;
  height: 8px;
  border-radius: 999px;
  background: rgba(92, 211, 255, 0.08);
  overflow: hidden;
}

.rank-bar {
  height: 100%;
  border-radius: 999px;
  transition: width 0.6s cubic-bezier(0.2, 0.8, 0.2, 1);
}

.rank-avg {
  flex: 0 0 40px;
  font-size: 0.92rem;
  font-weight: 900;
  text-align: right;
}

/* ─── 响应式 ─── */
@media (max-width: 1200px) {
  .radar-grid > * {
    flex: 0 1 calc((100% - 1.5rem) / 2);
  }
}

@media (max-width: 680px) {
  .radar-grid > * {
    flex: 0 1 100%;
    min-width: 0;
  }

  .table-head,
  .table-row {
    grid-template-columns: 1fr repeat(6, 42px);
  }

  .table-head .col-score,
  .table-row .col-score {
    font-size: 0.68rem;
  }
}
</style>
