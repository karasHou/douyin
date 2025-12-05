<template>
  <div class="Order">
    <div class="header">
      <div class="left" @click="$router.back()">
        <Icon icon="ep:arrow-left" />
      </div>
      <div class="title">我的订单</div>
      <div class="right"></div>
    </div>

    <div class="order-tabs">
      <div
        v-for="tab in orderTabs"
        :key="tab.status"
        class="tab-item"
        :class="{ active: activeTab === tab.status }"
        @click="activeTab = tab.status"
      >
        {{ tab.label }}
      </div>
    </div>

    <ScrollList class="order-list" :api="getOrders">
      <template v-slot="{ list }">
        <div
          v-for="order in list"
          :key="order.orderId"
          class="order-item"
        >
          <!-- 订单顶部信息 -->
          <div class="order-header">
            <div class="order-status" :class="order.status">
              {{ getStatusText(order.status) }}
            </div>
            <div class="order-info">
              <div class="order-number">订单号：{{ order.orderId }}</div>
              <div class="order-time">下单时间：{{ order.createTime }}</div>
            </div>
          </div>

          <!-- 订单商品列表 -->
          <div class="order-goods">
            <div
              v-for="item in order.items"
              :key="item.id"
              class="goods-item"
            >
              <div class="goods-image" @click="navToGoodsDetail(item)">
                <img v-lazy="_checkImgUrl('goods/' + item.cover)" alt="" />
              </div>
              <div class="goods-info">
                <div class="goods-name">{{ item.name }}</div>
                <div class="goods-spec" v-if="item.spec">{{ item.spec }}</div>
                <div class="goods-footer">
                  <div class="goods-price">
                    ￥{{ item.real_price || item.price }}
                  </div>
                  <div class="goods-quantity">x{{ item.quantity }}</div>
                </div>
              </div>
            </div>
          </div>

          <!-- 订单底部信息 -->
          <div class="order-footer">
            <div class="order-total">
              共{{ order.totalItems }}件商品 合计：
              <span class="total-price">￥{{ order.totalAmount }}</span>
            </div>
            <div class="order-actions">
              <button
                v-for="action in getOrderActions(order.status)"
                :key="action.type"
                class="action-btn"
                :class="action.type"
                @click="handleOrderAction(action.type, order)"
              >
                {{ action.label }}
              </button>
            </div>
          </div>
        </div>
      </template>
    </ScrollList>
  </div>
</template>

<script setup lang="tsx">
import { ref } from 'vue'
import { useNav } from '@/utils/hooks/useNav'
import { _checkImgUrl } from '@/utils'
import ScrollList from '@/components/ScrollList.vue'
import { getOrders, cancelOrder, confirmOrder, deleteOrder, getLogisticsInfo } from '@/api/order'

defineOptions({
  name: 'Order'
})

const nav = useNav()
const activeTab = ref('all')

// 订单标签
const orderTabs = [
  { status: 'all', label: '全部' },
  { status: 'pending_payment', label: '待支付' },
  { status: 'pending_shipment', label: '待发货' },
  { status: 'pending_receipt', label: '待收货' },
  { status: 'completed', label: '已完成' },
  { status: 'cancelled', label: '已取消' }
]

// 获取订单状态文本
const getStatusText = (status: string): string => {
  const statusMap: { [key: string]: string } = {
    pending_payment: '待支付',
    pending_shipment: '待发货',
    pending_receipt: '待收货',
    completed: '已完成',
    cancelled: '已取消'
  }
  return statusMap[status] || ''
}

// 获取订单操作按钮
const getOrderActions = (status: string) => {
  const actionsMap: { [key: string]: Array<{ type: string; label: string }> } = {
    pending_payment: [
      { type: 'pay', label: '立即支付' },
      { type: 'cancel', label: '取消订单' }
    ],
    pending_shipment: [
      { type: 'remind', label: '提醒发货' }
    ],
    pending_receipt: [
      { type: 'confirm', label: '确认收货' },
      { type: 'logistics', label: '查看物流' }
    ],
    completed: [
      { type: 'evaluate', label: '评价' },
      { type: 'delete', label: '删除订单' }
    ],
    cancelled: [
      { type: 'delete', label: '删除订单' }
    ]
  }
  return actionsMap[status] || []
}

// 处理订单操作
const handleOrderAction = async (actionType: string, order: any) => {
  try {
    switch (actionType) {
      case 'pay':
        // 处理支付逻辑
        console.log('支付订单:', order)
        // 这里可以添加支付逻辑
        break
      case 'cancel':
        // 处理取消订单逻辑
        const cancelResult = await cancelOrder(order.orderId)
        if (cancelResult.code === 200) {
          // 取消成功，可以刷新订单列表或更新本地状态
          console.log('取消订单成功:', cancelResult)
          // 这里可以添加提示信息或刷新页面
        } else {
          console.error('取消订单失败:', cancelResult)
        }
        break
      case 'remind':
        // 处理提醒发货逻辑
        console.log('提醒发货:', order)
        // 这里可以添加提醒发货逻辑
        break
      case 'confirm':
        // 处理确认收货逻辑
        const confirmResult = await confirmOrder(order.orderId)
        if (confirmResult.code === 200) {
          // 确认收货成功，可以刷新订单列表或更新本地状态
          console.log('确认收货成功:', confirmResult)
          // 这里可以添加提示信息或刷新页面
        } else {
          console.error('确认收货失败:', confirmResult)
        }
        break
      case 'logistics':
        // 处理查看物流逻辑
        const logisticsResult = await getLogisticsInfo(order.orderId)
        if (logisticsResult.code === 200) {
          // 查看物流成功，可以显示物流信息
          console.log('物流信息:', logisticsResult.data)
          // 这里可以添加显示物流信息的逻辑
        } else {
          console.error('获取物流信息失败:', logisticsResult)
        }
        break
      case 'evaluate':
        // 处理评价逻辑
        console.log('评价订单:', order)
        // 这里可以添加评价逻辑
        break
      case 'delete':
        // 处理删除订单逻辑
        const deleteResult = await deleteOrder(order.orderId)
        if (deleteResult.code === 200) {
          // 删除订单成功，可以刷新订单列表或更新本地状态
          console.log('删除订单成功:', deleteResult)
          // 这里可以添加提示信息或刷新页面
        } else {
          console.error('删除订单失败:', deleteResult)
        }
        break
      default:
        break
    }
  } catch (error) {
    console.error('处理订单操作失败:', error)
  }
}

// 跳转到商品详情页
const navToGoodsDetail = (goods: any) => {
  nav('/shop/detail', {}, goods)
}
</script>

<style scoped lang="less">
.Order {
  background: #f8f8f8;
  min-height: 100vh;

  .header {
    display: flex;
    align-items: center;
    justify-content: space-between;
    height: 44rem;
    padding: 0 15rem;
    background: white;
    box-shadow: 0 2rem 8rem rgba(0, 0, 0, 0.1);

    .left,
    .right {
      width: 40rem;
      display: flex;
      align-items: center;

      svg {
        font-size: 20rem;
        color: #333;
      }
    }

    .title {
      font-size: 18rem;
      font-weight: 500;
      color: #333;
    }
  }

  .order-tabs {
    display: flex;
    overflow-x: auto;
    background: white;
    padding: 10rem 0;
    margin-bottom: 10rem;
    box-shadow: 0 2rem 4rem rgba(0, 0, 0, 0.05);

    .tab-item {
      flex-shrink: 0;
      padding: 8rem 20rem;
      margin: 0 5rem;
      font-size: 14rem;
      color: #666;
      border-radius: 20rem;
      background: #f5f5f5;
      white-space: nowrap;
      transition: all 0.3s ease;

      &.active {
        background: #fe2c55;
        color: white;
      }

      &:hover {
        background: #fe2c55;
        color: white;
      }
    }
  }

  .order-list {
    padding: 0 10rem 10rem;

    .order-item {
      background: white;
      border-radius: 8rem;
      margin-bottom: 10rem;
      overflow: hidden;

      .order-header {
        display: flex;
        justify-content: space-between;
        align-items: center;
        padding: 12rem 15rem;
        background: #fafafa;
        border-bottom: 1rem solid #f0f0f0;

        .order-status {
          font-size: 14rem;
          font-weight: 500;
          padding: 4rem 12rem;
          border-radius: 4rem;

          &.pending_payment {
            background: #fff3e0;
            color: #ff9800;
          }

          &.pending_shipment {
            background: #e3f2fd;
            color: #2196f3;
          }

          &.pending_receipt {
            background: #e8f5e9;
            color: #4caf50;
          }

          &.completed {
            background: #f3e5f5;
            color: #9c27b0;
          }

          &.cancelled {
            background: #f5f5f5;
            color: #9e9e9e;
          }
        }

        .order-info {
          text-align: right;
          font-size: 12rem;
          color: #999;

          .order-number,
          .order-time {
            margin-bottom: 4rem;
          }
        }
      }

      .order-goods {
        padding: 15rem;

        .goods-item {
          display: flex;
          align-items: center;
          margin-bottom: 15rem;

          &:last-child {
            margin-bottom: 0;
          }

          .goods-image {
            width: 80rem;
            height: 80rem;
            border-radius: 8rem;
            overflow: hidden;
            margin-right: 15rem;
            background: #f5f5f5;

            img {
              width: 100%;
              height: 100%;
              object-fit: cover;
            }

            &:hover {
              opacity: 0.9;
            }
          }

          .goods-info {
            flex: 1;
            display: flex;
            flex-direction: column;
            justify-content: space-between;
            min-height: 80rem;

            .goods-name {
              font-size: 14rem;
              color: #333;
              line-height: 1.4;
              margin-bottom: 8rem;
              display: -webkit-box;
              -webkit-box-orient: vertical;
              -webkit-line-clamp: 2;
              overflow: hidden;
            }

            .goods-spec {
              font-size: 12rem;
              color: #999;
              margin-bottom: 12rem;
            }

            .goods-footer {
              display: flex;
              justify-content: space-between;
              align-items: center;

              .goods-price {
                font-size: 16rem;
                color: #fe2c55;
                font-weight: 500;
              }

              .goods-quantity {
                font-size: 14rem;
                color: #666;
              }
            }
          }
        }
      }

      .order-footer {
        display: flex;
        justify-content: space-between;
        align-items: center;
        padding: 12rem 15rem;
        background: #fafafa;
        border-top: 1rem solid #f0f0f0;

        .order-total {
          font-size: 14rem;
          color: #666;

          .total-price {
            font-size: 18rem;
            color: #fe2c55;
            font-weight: 500;
          }
        }

        .order-actions {
          display: flex;
          gap: 10rem;

          .action-btn {
            padding: 8rem 16rem;
            border-radius: 6rem;
            font-size: 14rem;
            border: none;
            background: transparent;
            cursor: pointer;
            transition: all 0.3s ease;

            &.pay,
            &.confirm {
              background: #fe2c55;
              color: white;
            }

            &.cancel,
            &.delete,
            &.remind,
            &.logistics,
            &.evaluate {
              background: white;
              color: #666;
              border: 1rem solid #e0e0e0;
            }

            &:hover {
              opacity: 0.9;
              transform: translateY(-1rem);
            }
          }
        }
      }
    }
  }
}
</style>
