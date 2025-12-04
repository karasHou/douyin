// 天气预报mock数据
import type { WeatherResponse } from '../types/weather'

// 天气状况数组
const weatherConditions = [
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
  '雷阵雨',
  '雾霾'
]

// 生成随机天气状况
const getRandomCondition = () =>
  weatherConditions[Math.floor(Math.random() * weatherConditions.length)]

// 生成小时天气数据
const generateHourlyWeather = () => {
  const hourlyData: any[] = []
  const currentHour = new Date().getHours()

  for (let i = 0; i < 24; i++) {
    const hour = (currentHour + i) % 24
    const time = `${hour.toString().padStart(2, '0')}:00`

    // 模拟温度变化，白天温度高，晚上温度低
    let baseTemp = 22
    if (hour >= 6 && hour < 10) baseTemp = 18 + hour - 6
    else if (hour >= 10 && hour < 14) baseTemp = 22 + hour - 10
    else if (hour >= 14 && hour < 18) baseTemp = 26 - (hour - 14)
    else if (hour >= 18 && hour < 22) baseTemp = 22 - (hour - 18)
    else baseTemp = 16 - Math.abs(hour - 2)

    // 添加随机波动
    const temp = Math.round((baseTemp + (Math.random() - 0.5) * 2) * 10) / 10

    hourlyData.push({
      time,
      temp,
      condition: i === 0 ? '晴' : getRandomCondition(), // 当前小时固定为晴
      humidity: Math.round(40 + Math.random() * 40),
      windSpeed: Math.round(2 + Math.random() * 6)
    })
  }

  return hourlyData
}

// 生成日天气数据
const generateDailyWeather = () => {
  const dailyData: any[] = []
  const daysOfWeek = ['周日', '周一', '周二', '周三', '周四', '周五', '周六']
  const today = new Date()

  for (let i = 0; i < 15; i++) {
    const date = new Date(today)
    date.setDate(today.getDate() + i)

    // 模拟温度变化，假设未来一周有小幅度波动
    const baseTemp = 22 + (Math.random() - 0.5) * 6
    const high = Math.round((baseTemp + 3 + Math.random() * 4) * 10) / 10
    const low = Math.round((baseTemp - 3 - Math.random() * 4) * 10) / 10

    dailyData.push({
      date: date.toISOString().split('T')[0],
      dayOfWeek: daysOfWeek[date.getDay()],
      high,
      low,
      condition: getRandomCondition(),
      humidity: Math.round(40 + Math.random() * 40),
      windSpeed: Math.round(2 + Math.random() * 6),
      uvIndex: Math.round(1 + Math.random() * 9),
      precipitation: Math.round(Math.random() * 50)
    })
  }

  return dailyData
}

// 模拟天气API响应
export const getWeatherByCity = (cityId: string = '101010100'): WeatherResponse => {
  const hourly = generateHourlyWeather()
  const daily = generateDailyWeather()

  return {
    success: true,
    data: {
      city: {
        id: cityId,
        name: cityId === '101010100' ? '北京' : '上海',
        pinyin: cityId === '101010100' ? 'beijing' : 'shanghai',
        province: cityId === '101010100' ? '北京' : '上海',
        country: '中国'
      },
      current: {
        temp: hourly[0].temp,
        feelsLike: Math.round((hourly[0].temp + (Math.random() - 0.5) * 3) * 10) / 10,
        condition: '晴',
        windSpeed: hourly[0].windSpeed,
        humidity: hourly[0].humidity,
        pressure: Math.round(1010 + Math.random() * 20),
        visibility: Math.round(10 + Math.random() * 10),
        uvIndex: Math.round(5 + Math.random() * 5),
        updateTime: new Date().toISOString()
      },
      hourly,
      daily
    }
  }
}

// 模拟获取城市列表
export const getCities = () => {
  return {
    success: true,
    data: [
      { id: '101010100', name: '北京', pinyin: 'beijing', province: '北京', country: '中国' },
      { id: '101020100', name: '上海', pinyin: 'shanghai', province: '上海', country: '中国' },
      { id: '101280101', name: '广州', pinyin: 'guangzhou', province: '广东', country: '中国' },
      { id: '101280601', name: '深圳', pinyin: 'shenzhen', province: '广东', country: '中国' },
      { id: '101190101', name: '南京', pinyin: 'nanjing', province: '江苏', country: '中国' },
      { id: '101030100', name: '天津', pinyin: 'tianjin', province: '天津', country: '中国' },
      { id: '101110101', name: '西安', pinyin: 'xian', province: '陕西', country: '中国' },
      { id: '101040100', name: '重庆', pinyin: 'chongqing', province: '重庆', country: '中国' },
      { id: '101210101', name: '杭州', pinyin: 'hangzhou', province: '浙江', country: '中国' },
      { id: '101230101', name: '福州', pinyin: 'fuzhou', province: '福建', country: '中国' }
    ]
  }
}
