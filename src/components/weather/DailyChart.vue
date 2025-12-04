<template>
  <div class="daily-chart" ref="chartRef"></div>
</template>

<script setup lang="ts">
import { ref, onMounted, onUnmounted, watch, nextTick } from 'vue'
import * as echarts from 'echarts'
import type { DailyWeather } from '../../types/weather'

// 组件props
const props = defineProps({
  /**
   * 15天天气数据
   */
  dailyData: {
    type: Array as () => DailyWeather[],
    required: true
  }
})

// 图表容器引用
const chartRef = ref<HTMLElement | null>(null)
// 图表实例
let chartInstance: echarts.ECharts | null = null

// 初始化图表
const initChart = () => {
  if (!chartRef.value) return

  // 销毁已有图表实例
  if (chartInstance) {
    chartInstance.dispose()
  }

  // 创建新的图表实例
  chartInstance = echarts.init(chartRef.value)

  // 图表配置
  const option: echarts.EChartsOption = {
    // 响应式配置
    responsive: true,
    maintainAspectRatio: false,

    // 图表边距
    grid: {
      left: '3%',
      right: '4%',
      bottom: '3%',
      top: '15%',
      containLabel: true
    },

    // X轴配置
    xAxis: {
      type: 'category',
      data: props.dailyData.map((item) => item.dayOfWeek),
      axisLine: {
        lineStyle: {
          color: 'rgba(255, 255, 255, 0.3)'
        }
      },
      axisLabel: {
        color: 'rgba(255, 255, 255, 0.7)',
        fontSize: 11
      }
    },

    // Y轴配置
    yAxis: {
      type: 'value',
      axisLine: {
        lineStyle: {
          color: 'rgba(255, 255, 255, 0.3)'
        }
      },
      axisLabel: {
        color: 'rgba(255, 255, 255, 0.7)',
        fontSize: 11,
        formatter: '{value}°C'
      },
      splitLine: {
        lineStyle: {
          color: 'rgba(255, 255, 255, 0.1)',
          type: 'dashed'
        }
      }
    },

    // 提示框配置
    tooltip: {
      trigger: 'axis',
      backgroundColor: 'rgba(0, 0, 0, 0.8)',
      borderColor: 'rgba(255, 255, 255, 0.2)',
      textStyle: {
        color: 'white',
        fontSize: 12
      },
      formatter: (params: any) => {
        const dayIndex = params[0].dataIndex
        const dayData = props.dailyData[dayIndex]
        const date = new Date(dayData.date).toLocaleDateString('zh-CN', {
          month: 'short',
          day: 'numeric'
        })

        return `
          <div style="padding: 5rem 0;">
            <div style="font-weight: 500; margin-bottom: 3rem;">${dayData.dayOfWeek} ${date}</div>
            <div style="color: #FF5722;">最高温: ${dayData.high}°C</div>
            <div style="color: #2196F3;">最低温: ${dayData.low}°C</div>
            <div style="color: #4CAF50;">天气: ${dayData.condition}</div>
            <div style="color: #FF9800;">湿度: ${dayData.humidity}%</div>
            <div style="color: #9C27B0;">紫外线: ${dayData.uvIndex}</div>
          </div>
        `
      }
    },

    // 图例配置
    legend: {
      data: ['最高温', '最低温'],
      textStyle: {
        color: 'rgba(255, 255, 255, 0.7)',
        fontSize: 12
      },
      top: 0
    },

    // 数据系列配置
    series: [
      {
        name: '最高温',
        type: 'line',
        data: props.dailyData.map((item) => item.high),
        smooth: true,
        symbol: 'circle',
        symbolSize: 6,
        lineStyle: {
          color: '#FF5722',
          width: 3
        },
        itemStyle: {
          color: '#FF5722'
        },
        areaStyle: {
          color: new echarts.graphic.LinearGradient(0, 0, 0, 1, [
            { offset: 0, color: 'rgba(255, 87, 34, 0.3)' },
            { offset: 1, color: 'rgba(255, 87, 34, 0.05)' }
          ])
        }
      },
      {
        name: '最低温',
        type: 'line',
        data: props.dailyData.map((item) => item.low),
        smooth: true,
        symbol: 'circle',
        symbolSize: 6,
        lineStyle: {
          color: '#2196F3',
          width: 3
        },
        itemStyle: {
          color: '#2196F3'
        },
        areaStyle: {
          color: new echarts.graphic.LinearGradient(0, 0, 0, 1, [
            { offset: 0, color: 'rgba(33, 150, 243, 0.3)' },
            { offset: 1, color: 'rgba(33, 150, 243, 0.05)' }
          ])
        }
      }
    ]
  }

  // 设置图表配置
  chartInstance.setOption(option)
}

// 窗口大小变化时重置图表
const handleResize = () => {
  if (chartInstance) {
    chartInstance.resize()
  }
}

// 组件挂载时初始化图表
onMounted(() => {
  initChart()
  window.addEventListener('resize', handleResize)
})

// 监听数据变化，重新渲染图表
watch(
  () => props.dailyData,
  () => {
    nextTick(() => {
      initChart()
    })
  },
  { deep: true }
)

// 组件卸载时销毁图表
onUnmounted(() => {
  if (chartInstance) {
    chartInstance.dispose()
  }
  window.removeEventListener('resize', handleResize)
})
</script>

<style scoped lang="less">
.daily-chart {
  width: 100%;
  height: 250rem; // 设置图表高度，确保Echarts能正确渲染

  // 确保在容器大小变化时图表也能正确响应
  &:before {
    content: '';
    display: block;
    padding-top: 40%; // 控制图表的宽高比例
  }
}
</style>
