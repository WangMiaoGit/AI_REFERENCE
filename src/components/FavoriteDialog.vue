<script setup>
import { ref, watch } from 'vue'

const props = defineProps({
  modelValue: {
    type: Boolean,
    required: true
  },
  initialData: {
    type: Object,
    default: null
  }
})

const emit = defineEmits(['update:modelValue', 'submit'])

// 表单数据
const formData = ref({
  name: '',
  category: '',
  url: '',
  description: ''
})

// 重置表单
const resetForm = () => {
  formData.value = {
    name: '',
    category: '',
    url: '',
    description: ''
  }
}

// 监听初始数据变化（编辑模式）
watch(() => props.initialData, (newData) => {
  if (newData) {
    formData.value = { ...newData }
  } else {
    resetForm()
  }
}, { immediate: true })

// 关闭弹窗
const closeDialog = () => {
  emit('update:modelValue', false)
  resetForm()
}

// 提交表单
const handleSubmit = () => {
  // 验证必填字段
  if (!formData.value.name.trim()) {
    alert('请输入名称')
    return
  }
  if (!formData.value.category.trim()) {
    alert('请输入分类')
    return
  }
  if (!formData.value.url.trim()) {
    alert('请输入URL')
    return
  }

  // 确保 URL 格式正确
  let url = formData.value.url.trim()
  if (!url.startsWith('http://') && !url.startsWith('https://')) {
    url = 'https://' + url
  }

  // 生成 ID 和日期
  const submitData = {
    ...formData.value,
    id: props.initialData?.id || Date.now(),
    url: url,
    addedAt: props.initialData?.addedAt || new Date().toISOString().split('T')[0]
  }

  emit('submit', submitData)
  closeDialog()
}

// 阻止点击背景时关闭
const handleBackdropClick = (e) => {
  if (e.target === e.currentTarget) {
    closeDialog()
  }
}
</script>

<template>
  <Teleport to="body">
    <Transition name="dialog">
      <div v-if="modelValue" class="dialog-backdrop" @click="handleBackdropClick">
        <div class="dialog-container">
          <div class="dialog-header">
            <h2>{{ initialData ? '编辑收藏' : '添加收藏' }}</h2>
            <button class="close-btn" @click="closeDialog">×</button>
          </div>

          <form @submit.prevent="handleSubmit" class="dialog-form">
            <div class="form-group">
              <label for="name">名称 *</label>
              <input
                id="name"
                v-model="formData.name"
                type="text"
                placeholder="例如：ChatGPT"
                required
              />
            </div>

            <div class="form-group">
              <label for="category">分类 *</label>
              <input
                id="category"
                v-model="formData.category"
                type="text"
                placeholder="例如：AI模型、AI绘画、效率工具"
                required
              />
            </div>

            <div class="form-group">
              <label for="url">网址 *</label>
              <input
                id="url"
                v-model="formData.url"
                type="url"
                placeholder="例如：https://chat.openai.com"
                required
              />
            </div>

            <div class="form-group">
              <label for="description">描述</label>
              <textarea
                id="description"
                v-model="formData.description"
                rows="3"
                placeholder="简短描述这个工具的功能..."
              ></textarea>
            </div>

            <div class="form-actions">
              <button type="button" class="btn-cancel" @click="closeDialog">取消</button>
              <button type="submit" class="btn-submit">{{ initialData ? '保存修改' : '添加收藏' }}</button>
            </div>
          </form>
        </div>
      </div>
    </Transition>
  </Teleport>
</template>

<style scoped>
.dialog-backdrop {
  position: fixed;
  top: 0;
  left: 0;
  right: 0;
  bottom: 0;
  background: rgba(0, 0, 0, 0.7);
  backdrop-filter: blur(4px);
  display: flex;
  align-items: center;
  justify-content: center;
  z-index: 1000;
}

.dialog-container {
  background: linear-gradient(135deg, #1a1f2e 0%, #0f1419 100%);
  border: 1px solid rgba(255, 255, 255, 0.1);
  border-radius: 16px;
  padding: 2rem;
  width: 90%;
  max-width: 500px;
  box-shadow: 0 20px 60px rgba(0, 0, 0, 0.5);
}

.dialog-header {
  display: flex;
  justify-content: space-between;
  align-items: center;
  margin-bottom: 1.5rem;
}

.dialog-header h2 {
  font-size: 1.5rem;
  color: #fff;
  margin: 0;
}

.close-btn {
  background: none;
  border: none;
  color: #8b92a8;
  font-size: 2rem;
  cursor: pointer;
  line-height: 1;
  transition: color 0.3s ease;
}

.close-btn:hover {
  color: #fff;
}

.dialog-form {
  display: flex;
  flex-direction: column;
  gap: 1.25rem;
}

.form-group {
  display: flex;
  flex-direction: column;
  gap: 0.5rem;
}

.form-group label {
  color: #8b92a8;
  font-size: 0.875rem;
  font-weight: 500;
}

.form-group input,
.form-group textarea {
  padding: 0.75rem 1rem;
  background: rgba(255, 255, 255, 0.05);
  border: 1px solid rgba(255, 255, 255, 0.1);
  border-radius: 8px;
  color: #fff;
  font-size: 1rem;
  transition: all 0.3s ease;
}

.form-group input:focus,
.form-group textarea:focus {
  outline: none;
  border-color: #4facfe;
  background: rgba(79, 172, 254, 0.05);
}

.form-group textarea {
  resize: vertical;
  font-family: inherit;
}

.form-actions {
  display: flex;
  gap: 1rem;
  margin-top: 0.5rem;
}

.btn-cancel,
.btn-submit {
  flex: 1;
  padding: 0.75rem 1.5rem;
  border: none;
  border-radius: 8px;
  font-size: 1rem;
  font-weight: 500;
  cursor: pointer;
  transition: all 0.3s ease;
}

.btn-cancel {
  background: rgba(255, 255, 255, 0.1);
  color: #8b92a8;
}

.btn-cancel:hover {
  background: rgba(255, 255, 255, 0.15);
  color: #fff;
}

.btn-submit {
  background: linear-gradient(135deg, #4facfe 0%, #00f2fe 100%);
  color: #fff;
}

.btn-submit:hover {
  opacity: 0.9;
  transform: translateY(-2px);
  box-shadow: 0 4px 12px rgba(79, 172, 254, 0.3);
}

/* 过渡动画 */
.dialog-enter-active,
.dialog-leave-active {
  transition: opacity 0.3s ease;
}

.dialog-enter-from,
.dialog-leave-to {
  opacity: 0;
}

.dialog-enter-active .dialog-container,
.dialog-leave-active .dialog-container {
  transition: transform 0.3s ease;
}

.dialog-enter-from .dialog-container,
.dialog-leave-to .dialog-container {
  transform: scale(0.9) translateY(-20px);
}
</style>
