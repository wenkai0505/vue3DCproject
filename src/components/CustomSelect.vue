<template>
  <div
    class="custom-select"
    :class="{ 'is-active': isOpen, disabled: props.disabled }"
    ref="selectRef"
  >
    <div class="select-trigger" @click="toggleDropdown">
      <span class="selected-text">{{ selectedOption?.label || placeholder }}</span>
      <svg
        class="dropdown-arrow"
        :class="{ rotated: isOpen }"
        width="12"
        height="8"
        viewBox="0 0 12 8"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
      >
        <path
          d="M1 1.5L6 6.5L11 1.5"
          stroke="currentColor"
          stroke-width="2"
          stroke-linecap="round"
          stroke-linejoin="round"
        />
      </svg>
    </div>

    <!-- 使用 Teleport 將下拉框傳送到 body -->
    <Teleport to="body">
      <transition name="dropdown">
        <div v-if="isOpen" class="dropdown-menu-teleport" :style="dropdownStyle">
          <div class="dropdown-content">
            <div
              v-for="option in options"
              :key="option.value"
              class="dropdown-item"
              :class="{ selected: option.value === modelValue }"
              @click="selectOption(option)"
            >
              {{ option.label }}
            </div>
          </div>
        </div>
      </transition>
    </Teleport>
  </div>
</template>

<script setup lang="ts">
import { ref, computed, onMounted, onUnmounted, nextTick, watch } from 'vue'

interface Option {
  value: string | number
  label: string
}

interface Props {
  modelValue: string | number
  options: Option[]
  placeholder?: string
  disabled?: boolean
}

interface Emits {
  (e: 'update:modelValue', value: string | number): void
  (e: 'change', option: Option): void
}

const props = withDefaults(defineProps<Props>(), {
  placeholder: '請選擇',
  disabled: false,
})

const emit = defineEmits<Emits>()

const isOpen = ref(false)
const selectRef = ref<HTMLElement>()
const dropdownPosition = ref({ top: 0, left: 0, width: 0 })

const selectedOption = computed(() => {
  return props.options.find((option) => option.value === props.modelValue)
})

const dropdownStyle = computed(() => ({
  position: 'fixed' as const,
  top: `${dropdownPosition.value.top}px`,
  left: `${dropdownPosition.value.left}px`,
  width: `${dropdownPosition.value.width}px`,
  zIndex: 9999,
  marginTop: '4px',
}))

const updateDropdownPosition = async () => {
  if (!selectRef.value || !isOpen.value) return

  await nextTick()

  const rect = selectRef.value.getBoundingClientRect()
  dropdownPosition.value = {
    top: rect.bottom,
    left: rect.left,
    width: rect.width,
  }
}

const toggleDropdown = async () => {
  if (props.disabled) return

  if (!isOpen.value) {
    // 先計算位置，再顯示下拉框，避免從左上角移動的視覺效果
    if (selectRef.value) {
      const rect = selectRef.value.getBoundingClientRect()
      dropdownPosition.value = {
        top: rect.bottom,
        left: rect.left,
        width: rect.width,
      }
    }
    isOpen.value = true
  } else {
    isOpen.value = false
  }
}

const selectOption = (option: Option) => {
  emit('update:modelValue', option.value)
  emit('change', option)
  isOpen.value = false
}

const handleClickOutside = (event: Event) => {
  if (selectRef.value && !selectRef.value.contains(event.target as Node)) {
    // 檢查點擊是否在下拉框內
    const dropdownElement = document.querySelector('.dropdown-menu-teleport')
    if (dropdownElement && dropdownElement.contains(event.target as Node)) {
      return
    }
    isOpen.value = false
  }
}

const handleScroll = () => {
  if (isOpen.value) {
    updateDropdownPosition()
  }
}

const handleResize = () => {
  if (isOpen.value) {
    updateDropdownPosition()
  }
}

// 監聽 isOpen 變化來更新位置
watch(isOpen, (newValue) => {
  if (newValue) {
    updateDropdownPosition()
  }
})

onMounted(() => {
  document.addEventListener('click', handleClickOutside)
  window.addEventListener('scroll', handleScroll, true)
  window.addEventListener('resize', handleResize)
})

onUnmounted(() => {
  document.removeEventListener('click', handleClickOutside)
  window.removeEventListener('scroll', handleScroll, true)
  window.removeEventListener('resize', handleResize)
})
</script>

<style scoped>
.custom-select {
  position: relative;
  width: 100%;
}

.select-trigger {
  display: flex;
  align-items: center;
  justify-content: space-between;
  padding: 12px 16px;
  background: #1a1a2e;
  border: 1px solid #374151;
  border-radius: 8px;
  color: #ffffff;
  font-size: 14px;
  cursor: pointer;
  transition: all 0.2s ease;
  min-height: 48px;
  box-sizing: border-box;
}

.select-trigger:hover {
  border-color: #4b5563;
}

.custom-select.is-active .select-trigger {
  border-color: #d4af37;
  box-shadow: 0 0 0 1px rgba(212, 175, 55, 0.2);
}

.selected-text {
  flex: 1;
  text-align: left;
  white-space: nowrap;
  overflow: hidden;
  text-overflow: ellipsis;
}

.dropdown-arrow {
  color: #9ca3af;
  transition: transform 0.2s ease;
  flex-shrink: 0;
  margin-left: 8px;
}

.dropdown-arrow.rotated {
  transform: rotate(180deg);
}

.dropdown-menu {
  position: absolute;
  top: 100%;
  left: 0;
  right: 0;
  z-index: 9999;
  margin-top: 4px;
}

.dropdown-menu-teleport {
  position: fixed;
  z-index: 9999;
}

.dropdown-content {
  background: #1a1a2e;
  border: 1px solid #374151;
  border-radius: 8px;
  box-shadow:
    0 4px 6px -1px rgba(0, 0, 0, 0.3),
    0 2px 4px -1px rgba(0, 0, 0, 0.06);
  max-height: 200px;
  overflow-y: auto;
  padding: 4px 0;
}

.dropdown-item {
  padding: 12px 16px;
  color: #ffffff;
  font-size: 14px;
  cursor: pointer;
  transition: all 0.2s ease;
  border-left: 3px solid transparent;
}

.dropdown-item:hover {
  background: #2d3748;
  border-left-color: #d4af37;
}

.dropdown-item.selected {
  background: #16213e;
  color: #d4af37;
  border-left-color: #d4af37;
  font-weight: 500;
}

/* 過渡動畫 */
.dropdown-enter-active,
.dropdown-leave-active {
  transition: all 0.2s ease;
}

.dropdown-enter-from {
  opacity: 0;
  transform: translateY(-8px);
}

.dropdown-leave-to {
  opacity: 0;
  transform: translateY(-8px);
}

/* 自定義滾動條 */
.dropdown-content::-webkit-scrollbar {
  width: 6px;
}

.dropdown-content::-webkit-scrollbar-track {
  background: #2d3748;
  border-radius: 3px;
}

.dropdown-content::-webkit-scrollbar-thumb {
  background: #4a5568;
  border-radius: 3px;
}

.dropdown-content::-webkit-scrollbar-thumb:hover {
  background: #718096;
}

/* 禁用狀態 */
.custom-select.disabled .select-trigger {
  background: #2d3748;
  color: #6b7280;
  cursor: not-allowed;
  border-color: #374151;
}

.custom-select.disabled .dropdown-arrow {
  color: #6b7280;
}
</style>
