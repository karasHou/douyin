<template>
  <div class="weather-page">
    <!-- 页面头部 -->
    <div class="page-header">
      <div class="back-btn" @click="nav('/home')">
        <Icon icon="ep:arrow-left" />
      </div>
      <div class="city-selector" @click="showCitySelector = true">
        <span class="current-city">{{ weatherData?.city?.name || '北京' }}</span>
        <Icon icon="icon-park-outline:down-small" />
      </div>
      <div class="more-options">
        <Icon icon="icon-park-outline:more" />
      </div>
    </div>

    <!-- 当前天气信息 -->
    <div class="current-weather" v-if="weatherData">
      <div class="weather-main">
        <div class="temp-info">
          <span class="current-temp">{{ weatherData.current.temp }}°</span>
          <span class="feels-like">体感 {{ weatherData.current.feelsLike }}°</span>
        </div>
        <div class="weather-icon-wrapper">
          <WeatherIcon :condition="weatherData.current.condition" :size="80" />
          <span class="weather-condition">{{ weatherData.current.condition }}</span>
        </div>
      </div>

      <!-- 天气详情参数 -->
      <div class="weather-details">
        <div class="detail-item">
          <Icon icon="mdi:water-percent" />
          <span class="detail-label">湿度</span>
          <span class="detail-value">{{ weatherData.current.humidity }}%</span>
        </div>
        <div class="detail-item">
          <Icon icon="mdi:weather-windy" />
          <span class="detail-label">风速</span>
          <span class="detail-value">{{ weatherData.current.windSpeed }}m/s</span>
        </div>
        <div class="detail-item">
          <Icon icon="mdi:gauge" />
          <span class="detail-label">气压</span>
          <span class="detail-value">{{ weatherData.current.pressure }}hPa</span>
        </div>
        <div class="detail-item">
          <Icon icon="mdi:eye" />
          <span class="detail-label">能见度</span>
          <span class="detail-value">{{ weatherData.current.visibility }}km</span>
        </div>
        <div class="detail-item">
          <Icon icon="mdi:sunglasses" />
          <span class="detail-label">紫外线</span>
          <span class="detail-value">{{ weatherData.current.uvIndex }}</span>
        </div>
        <div class="detail-item">
          <Icon icon="mdi:clock-outline" />
          <span class="detail-label">更新时间</span>
          <span class="detail-value">{{ formattedUpdateTime }}</span>
        </div>
      </div>
    </div>

    <!-- 小时天气预报 -->
    <div class="hourly-forecast" v-if="weatherData">
      <div class="section-title">24小时预报</div>
      <div class="hourly-chart-wrapper">
        <HourlyChart :hourlyData="weatherData.hourly" />
      </div>
    </div>

    <!-- 15天天气预报 -->
    <div class="daily-forecast" v-if="weatherData">
      <div class="section-title">15天预报</div>
      <div class="daily-chart-wrapper">
        <DailyChart :dailyData="weatherData.daily" />
      </div>
    </div>

    <!-- 城市选择器弹窗（简化版） -->
    <BaseMask v-if="showCitySelector" @click="showCitySelector = false" mode="dark" />
    <div class="city-selector-popup" v-if="showCitySelector">
      <div class="popup-header">
        <span class="popup-title">选择城市</span>
        <Icon class="close-btn" icon="simple-line-icons:close" @click="showCitySelector = false" />
      </div>
      <div class="city-list">
        <div
          v-for="city in cities"
          :key="city.id"
          class="city-item"
          :class="{ active: city.id === selectedCityId }"
          @click="selectCity(city.id)"
        >
          {{ city.name }}
        </div>
      </div>
    </div>
  </div>
</template>

<script setup lang="ts">
import { ref, onMounted, computed } from 'vue'
import { useNav } from '@/utils/hooks/useNav'
import { fetchWeatherByCity, fetchCities } from '../../api/weather'
import type { WeatherResponse } from '../../types/weather'
import WeatherIcon from '../../components/weather/WeatherIcon.vue'
import HourlyChart from '../../components/weather/HourlyChart.vue'
import DailyChart from '../../components/weather/DailyChart.vue'
import BaseMask from '../../components/BaseMask.vue'

const nav = useNav()

// 响应式状态
const weatherData = ref<WeatherResponse['data'] | null>(null)
const cities = ref<any[]>([])
const selectedCityId = ref<string>('101010100')
const showCitySelector = ref<boolean>(false)
const loading = ref<boolean>(true)

// 计算属性：格式化更新时间
const formattedUpdateTime = computed(() => {
  if (!weatherData.value?.current.updateTime) return ''
  const date = new Date(weatherData.value.current.updateTime)
  return `${date.getHours().toString().padStart(2, '0')}:${date.getMinutes().toString().padStart(2, '0')}`
})

// 获取天气数据
const fetchWeatherData = async (cityId: string = selectedCityId.value) => {
  try {
    loading.value = true
    const response = await fetchWeatherByCity(cityId)
    if (response.success) {
      weatherData.value = response.data
    }
  } catch (error) {
    console.error('获取天气数据失败:', error)
  } finally {
    loading.value = false
  }
}

// 获取城市列表
const fetchCitiesData = async () => {
  try {
    const response = await fetchCities()
    if (response.success) {
      cities.value = response.data
    }
  } catch (error) {
    console.error('获取城市列表失败:', error)
  }
}

// 选择城市
const selectCity = (cityId: string) => {
  selectedCityId.value = cityId
  fetchWeatherData(cityId)
  showCitySelector.value = false
}

// 组件挂载时获取数据
onMounted(() => {
  fetchWeatherData()
  fetchCitiesData()
})
</script>

<style scoped lang="less">
.weather-page {
  min-height: 100vh;
  background: linear-gradient(to bottom, #1e3c72, #2a5298);
  color: white;
  padding-bottom: 40rem;

  // 页面头部
  .page-header {
    display: flex;
    justify-content: space-between;
    align-items: center;
    padding: 20rem 15rem;
    font-size: 16rem;

    .back-btn,
    .more-options {
      padding: 8rem;
      cursor: pointer;
      border-radius: 50%;
      transition: background-color 0.3s ease;

      &:hover {
        background: rgba(255, 255, 255, 0.1);
      }

      svg {
        font-size: 20rem;
      }
    }

    .city-selector {
      display: flex;
      align-items: center;
      gap: 8rem;
      cursor: pointer;
      padding: 8rem 15rem;
      border-radius: 20rem;
      transition: background-color 0.3s ease;

      &:hover {
        background: rgba(255, 255, 255, 0.1);
      }

      .current-city {
        font-weight: 500;
      }

      svg {
        font-size: 12rem;
      }
    }
  }

  // 当前天气信息
  .current-weather {
    padding: 0 20rem;

    .weather-main {
      display: flex;
      justify-content: space-between;
      align-items: center;
      margin-bottom: 30rem;

      .temp-info {
        display: flex;
        flex-direction: column;
        gap: 5rem;

        .current-temp {
          font-size: 72rem;
          font-weight: 300;
          line-height: 1;
        }

        .feels-like {
          font-size: 14rem;
          color: rgba(255, 255, 255, 0.7);
        }
      }

      .weather-icon-wrapper {
        display: flex;
        flex-direction: column;
        align-items: center;
        gap: 10rem;

        .weather-condition {
          font-size: 16rem;
          font-weight: 500;
        }
      }
    }

    // 天气详情参数
    .weather-details {
      display: grid;
      grid-template-columns: repeat(3, 1fr);
      gap: 15rem;

      .detail-item {
        display: flex;
        flex-direction: column;
        align-items: center;
        gap: 5rem;
        padding: 15rem;
        background: rgba(255, 255, 255, 0.05);
        border-radius: 12rem;
        backdrop-filter: blur(10px);

        svg {
          font-size: 24rem;
          color: rgba(255, 255, 255, 0.8);
        }

        .detail-label {
          font-size: 12rem;
          color: rgba(255, 255, 255, 0.6);
        }

        .detail-value {
          font-size: 14rem;
          font-weight: 500;
        }
      }
    }
  }

  // 小时天气预报
  .hourly-forecast,
  .daily-forecast {
    margin-top: 30rem;
    padding: 0 20rem;

    .section-title {
      font-size: 16rem;
      font-weight: 500;
      margin-bottom: 15rem;
    }

    .hourly-chart-wrapper,
    .daily-chart-wrapper {
      background: rgba(255, 255, 255, 0.05);
      border-radius: 12rem;
      padding: 20rem;
      backdrop-filter: blur(10px);
    }
  }

  // 城市选择器弹窗
  .city-selector-popup {
    position: fixed;
    top: 50%;
    left: 50%;
    transform: translate(-50%, -50%);
    width: 90%;
    max-width: 400rem;
    background: rgb(29, 29, 29);
    border-radius: 16rem;
    overflow: hidden;
    z-index: 1000;

    .popup-header {
      display: flex;
      justify-content: space-between;
      align-items: center;
      padding: 15rem 20rem;
      border-bottom: 1px solid rgba(255, 255, 255, 0.1);

      .popup-title {
        font-size: 16rem;
        font-weight: 500;
      }

      .close-btn {
        cursor: pointer;
        padding: 5rem;
        transition: color 0.3s ease;

        &:hover {
          color: rgba(255, 255, 255, 0.7);
        }

        svg {
          font-size: 18rem;
        }
      }
    }

    .city-list {
      max-height: 300rem;
      overflow-y: auto;

      .city-item {
        padding: 15rem 20rem;
        cursor: pointer;
        transition: background-color 0.3s ease;

        &:hover {
          background: rgba(255, 255, 255, 0.05);
        }

        &.active {
          background: rgba(30, 60, 114, 0.5);
          color: #4caf50;
        }
      }
    }
  }
}
</style>
