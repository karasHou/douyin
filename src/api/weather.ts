// 天气API接口
import { getWeatherByCity, getCities } from '../mock/weather'
import type { WeatherResponse } from '../types/weather'

/**
 * 根据城市ID获取天气信息
 * @param cityId 城市ID，默认为北京
 * @returns Promise<WeatherResponse> 天气响应数据
 */
export const fetchWeatherByCity = (cityId: string = '101010100'): Promise<WeatherResponse> => {
  // 模拟API请求延迟
  return new Promise((resolve) => {
    setTimeout(() => {
      resolve(getWeatherByCity(cityId))
    }, 500)
  })
}

/**
 * 获取城市列表
 * @returns Promise<{ success: boolean; data: any[] }> 城市列表响应数据
 */
export const fetchCities = (): Promise<{ success: boolean; data: any[] }> => {
  // 模拟API请求延迟
  return new Promise((resolve) => {
    setTimeout(() => {
      resolve(getCities())
    }, 300)
  })
}
