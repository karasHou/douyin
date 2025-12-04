// 天气数据类型定义

/**
 * 当前天气数据结构
 */
export interface CurrentWeather {
  temp: number // 当前温度
  feelsLike: number // 体感温度
  condition: string // 天气状况（晴、多云、阴、雨、雪等）
  windSpeed: number // 风速
  humidity: number // 湿度
  pressure: number // 气压
  visibility: number // 能见度
  uvIndex: number // 紫外线指数
  updateTime: string // 更新时间
}

/**
 * 小时天气数据结构
 */
export interface HourlyWeather {
  time: string // 时间（如"12:00"）
  temp: number // 温度
  condition: string // 天气状况
  humidity: number // 湿度
  windSpeed: number // 风速
}

/**
 * 日天气数据结构
 */
export interface DailyWeather {
  date: string // 日期（如"2024-01-01"）
  dayOfWeek: string // 星期几（如"周一"）
  high: number // 最高温度
  low: number // 最低温度
  condition: string // 天气状况
  humidity: number // 湿度
  windSpeed: number // 风速
  uvIndex: number // 紫外线指数
  precipitation: number // 降水量
}

/**
 * 城市数据结构
 */
export interface City {
  id: string // 城市ID
  name: string // 城市名称
  pinyin: string // 城市拼音
  province: string // 省份
  country: string // 国家
}

/**
 * 天气预报响应数据结构
 */
export interface WeatherResponse {
  success: boolean
  data: {
    city: City
    current: CurrentWeather
    hourly: HourlyWeather[]
    daily: DailyWeather[]
  }
}
