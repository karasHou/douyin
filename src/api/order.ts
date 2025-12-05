import { request } from '@/utils/request'

export interface OrderItem {
  id: string
  name: string
  cover: string
  price: number
  real_price?: number
  spec?: string
  quantity: number
}

export interface Order {
  orderId: string
  status: 'all' | 'pending_payment' | 'pending_shipment' | 'pending_receipt' | 'completed' | 'cancelled'
  createTime: string
  items: OrderItem[]
  totalAmount: number
  totalItems: number
}

export interface GetOrdersParams {
  status?: string
  pageNo?: number
  pageSize?: number
}

export interface GetOrdersResponse {
  data: {
    total: number
    list: Order[]
  }
  code: number
  msg: string
}

/**
 * 获取订单列表
 * @param params 查询参数
 * @returns 订单列表
 */
export const getOrders = (params?: GetOrdersParams): Promise<GetOrdersResponse> => {
  return request({ url: '/order/list', method: 'get', params })
}

/**
 * 取消订单
 * @param orderId 订单ID
 * @returns 取消结果
 */
export const cancelOrder = (orderId: string): Promise<any> => {
  return request({ url: `/order/${orderId}/cancel`, method: 'post' })
}

/**
 * 确认收货
 * @param orderId 订单ID
 * @returns 确认结果
 */
export const confirmOrder = (orderId: string): Promise<any> => {
  return request({ url: `/order/${orderId}/confirm`, method: 'post' })
}

/**
 * 删除订单
 * @param orderId 订单ID
 * @returns 删除结果
 */
export const deleteOrder = (orderId: string): Promise<any> => {
  return request({ url: `/order/${orderId}/delete`, method: 'post' })
}

/**
 * 获取物流信息
 * @param orderId 订单ID
 * @returns 物流信息
 */
export const getLogisticsInfo = (orderId: string): Promise<any> => {
  return request({ url: `/order/${orderId}/logistics`, method: 'get' })
}
