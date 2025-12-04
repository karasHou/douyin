<template>
  <svg
    class="weather-icon"
    :width="size"
    :height="size"
    viewBox="0 0 24 24"
    fill="none"
    xmlns="http://www.w3.org/2000/svg"
  >
    <!-- 晴天 -->
    <g v-if="condition === '晴'">
      <circle cx="12" cy="12" r="5" fill="#FFD700" />
      <line x1="12" y1="1" x2="12" y2="3" stroke="#FFD700" stroke-width="2" />
      <line x1="12" y1="21" x2="12" y2="23" stroke="#FFD700" stroke-width="2" />
      <line x1="4.22" y1="4.22" x2="5.64" y2="5.64" stroke="#FFD700" stroke-width="2" />
      <line x1="18.36" y1="18.36" x2="19.78" y2="19.78" stroke="#FFD700" stroke-width="2" />
      <line x1="1" y1="12" x2="3" y2="12" stroke="#FFD700" stroke-width="2" />
      <line x1="21" y1="12" x2="23" y2="12" stroke="#FFD700" stroke-width="2" />
      <line x1="4.22" y1="19.78" x2="5.64" y2="18.36" stroke="#FFD700" stroke-width="2" />
      <line x1="18.36" y1="5.64" x2="19.78" y2="4.22" stroke="#FFD700" stroke-width="2" />
    </g>

    <!-- 多云 -->
    <g v-else-if="condition === '多云'">
      <circle cx="12" cy="12" r="5" fill="#FFD700" />
      <ellipse cx="15" cy="11" rx="4" ry="3" fill="#D3D3D3" />
      <ellipse cx="10" cy="13" rx="4" ry="3" fill="#D3D3D3" />
    </g>

    <!-- 阴天 -->
    <g v-else-if="condition === '阴'">
      <ellipse cx="12" cy="12" rx="6" ry="5" fill="#A9A9A9" />
      <ellipse cx="9" cy="10" rx="4" ry="3" fill="#808080" />
      <ellipse cx="15" cy="13" rx="4" ry="3" fill="#808080" />
    </g>

    <!-- 小雨 -->
    <g v-else-if="condition === '小雨'">
      <ellipse cx="12" cy="10" rx="5" ry="4" fill="#87CEEB" />
      <line
        x1="10"
        y1="14"
        x2="10"
        y2="17"
        stroke="#1E90FF"
        stroke-width="1.5"
        stroke-linecap="round"
      />
      <line
        x1="12"
        y1="13"
        x2="12"
        y2="16"
        stroke="#1E90FF"
        stroke-width="1.5"
        stroke-linecap="round"
      />
      <line
        x1="14"
        y1="14"
        x2="14"
        y2="17"
        stroke="#1E90FF"
        stroke-width="1.5"
        stroke-linecap="round"
      />
    </g>

    <!-- 中雨 -->
    <g v-else-if="condition === '中雨'">
      <ellipse cx="12" cy="10" rx="5" ry="4" fill="#6495ED" />
      <line
        x1="9"
        y1="13"
        x2="9"
        y2="18"
        stroke="#0000CD"
        stroke-width="2"
        stroke-linecap="round"
      />
      <line
        x1="12"
        y1="12"
        x2="12"
        y2="17"
        stroke="#0000CD"
        stroke-width="2"
        stroke-linecap="round"
      />
      <line
        x1="15"
        y1="13"
        x2="15"
        y2="18"
        stroke="#0000CD"
        stroke-width="2"
        stroke-linecap="round"
      />
    </g>

    <!-- 大雨 -->
    <g v-else-if="condition === '大雨' || condition === '暴雨'">
      <ellipse cx="12" cy="9" rx="6" ry="4" fill="#4169E1" />
      <line
        x1="8"
        y1="12"
        x2="8"
        y2="19"
        stroke="#00008B"
        stroke-width="2.5"
        stroke-linecap="round"
      />
      <line
        x1="11"
        y1="11"
        x2="11"
        y2="18"
        stroke="#00008B"
        stroke-width="2.5"
        stroke-linecap="round"
      />
      <line
        x1="14"
        y1="12"
        x2="14"
        y2="19"
        stroke="#00008B"
        stroke-width="2.5"
        stroke-linecap="round"
      />
      <line
        x1="17"
        y1="13"
        x2="17"
        y2="20"
        stroke="#00008B"
        stroke-width="2.5"
        stroke-linecap="round"
      />
    </g>

    <!-- 小雪 -->
    <g v-else-if="condition === '小雪'">
      <ellipse cx="12" cy="10" rx="5" ry="4" fill="#B0C4DE" />
      <path d="M10,15 L11,17 L9,17 Z" fill="#F0F8FF" />
      <path d="M13,14 L14,16 L12,16 Z" fill="#F0F8FF" />
      <path d="M15,16 L16,18 L14,18 Z" fill="#F0F8FF" />
    </g>

    <!-- 中雪、大雪、暴雪 -->
    <g v-else-if="condition === '中雪' || condition === '大雪' || condition === '暴雪'">
      <ellipse cx="12" cy="9" rx="6" ry="4" fill="#A9A9A9" />
      <path d="M9,14 L10,16 L8,16 Z" fill="#FFFFFF" />
      <path d="M12,13 L13,15 L11,15 Z" fill="#FFFFFF" />
      <path d="M15,14 L16,16 L14,16 Z" fill="#FFFFFF" />
      <path d="M10,17 L11,19 L9,19 Z" fill="#FFFFFF" />
      <path d="M13,16 L14,18 L12,18 Z" fill="#FFFFFF" />
    </g>

    <!-- 雷阵雨 -->
    <g v-else-if="condition === '雷阵雨'">
      <ellipse cx="12" cy="10" rx="5" ry="4" fill="#4682B4" />
      <line
        x1="10"
        y1="14"
        x2="10"
        y2="18"
        stroke="#1E90FF"
        stroke-width="2"
        stroke-linecap="round"
      />
      <line
        x1="13"
        y1="13"
        x2="13"
        y2="17"
        stroke="#1E90FF"
        stroke-width="2"
        stroke-linecap="round"
      />
      <path d="M15,12 L18,15 L17,15 L19,17 L16,17 L15,14 Z" fill="#FFD700" />
    </g>

    <!-- 雾霾 -->
    <g v-else-if="condition === '雾霾'">
      <ellipse cx="12" cy="11" rx="5" ry="3" fill="#D3D3D3" />
      <ellipse cx="10" cy="14" rx="4" ry="2.5" fill="#A9A9A9" />
      <ellipse cx="14" cy="15" rx="4" ry="2.5" fill="#A9A9A9" />
    </g>

    <!-- 默认情况（未知天气） -->
    <g v-else>
      <circle cx="12" cy="12" r="5" fill="#808080" />
      <line x1="12" y1="8" x2="12" y2="16" stroke="#FFFFFF" stroke-width="2" />
      <line x1="8" y1="12" x2="16" y2="12" stroke="#FFFFFF" stroke-width="2" />
    </g>
  </svg>
</template>

<script setup lang="ts">
import { computed } from 'vue'

// 定义组件props
const props = defineProps({
  /**
   * 天气状况
   * 支持的天气类型：晴、多云、阴、小雨、中雨、大雨、暴雨、小雪、中雪、大雪、暴雪、雷阵雨、雾霾
   */
  condition: {
    type: String,
    required: true,
    validator: (value: string) => {
      const validConditions = [
        '晴',
        '多云',
        '阴',
        '小雨',
        '中雨',
        '大雨',
        '暴雨',
        '小雪',
        '中雪',
        '大雪',
        '暴雪',
        '雷阵雨',
        '雾霾'
      ]
      return validConditions.includes(value)
    }
  },

  /**
   * 图标尺寸（宽度和高度）
   * 默认值为24
   */
  size: {
    type: Number,
    default: 24
  }
})

// 计算属性示例（如果需要）
const iconClass = computed(() => {
  return `weather-icon-${props.condition}`
})
</script>

<style scoped lang="less">
.weather-icon {
  display: inline-block;
  vertical-align: middle;

  // 可以添加一些动画效果
  transition: transform 0.3s ease;

  &:hover {
    transform: scale(1.1);
  }
}
</style>
