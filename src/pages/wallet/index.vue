<template>
  <div class="wallet-container">
    <!-- 顶部导航栏 -->
    <div class="wallet-header">
      <button class="back-btn" @click="goBack">
        <span class="back-icon">←</span>
        <span class="back-text">返回</span>
      </button>
      <div class="header-title">钱包</div>
      <div class="header-right"></div>
    </div>

    <!-- 页面内容 -->
    <div class="wallet-content">
      <!-- 顶部余额信息 -->
      <div class="balance-section">
        <div class="balance-card">
          <div class="balance-header">
            <h2>我的余额</h2>
            <button class="hide-btn" @click="toggleBalanceVisible">
              {{ balanceVisible ? '隐藏' : '显示' }}
            </button>
          </div>
        <div class="balance-amount">
          <span class="currency">¥</span>
          <span class="amount">{{ balanceVisible ? formattedBalance : '•••••••' }}</span>
        </div>
        <div class="balance-info">
          <div class="info-item">
            <span class="label">可用余额</span>
            <span class="value">{{ balanceVisible ? formattedAvailableBalance : '•••••••' }}</span>
          </div>
          <div class="info-item">
            <span class="label">收益</span>
            <span class="value income">+¥{{ balanceVisible ? formattedIncome : '•••••••' }}</span>
          </div>
          <div class="info-item">
            <span class="label">收益率</span>
            <span class="value rate">{{ balanceVisible ? formattedRate : '•••••••' }}</span>
          </div>
        </div>
      </div>
    </div>

    <!-- 操作按钮 -->
    <div class="action-section">
      <div class="action-buttons">
        <button class="action-btn" @click="withdraw">
          <span class="action-icon">💰</span>
          <span>提现</span>
        </button>
        <button class="action-btn" @click="recharge">
          <span class="action-icon">💳</span>
          <span>充值</span>
        </button>
        <button class="action-btn" @click="transfer">
          <span class="action-icon">🔄</span>
          <span>转账</span>
        </button>
        <button class="action-btn" @click="moreActions">
          <span class="action-icon">⋮</span>
          <span>更多</span>
        </button>
      </div>
    </div>

    <!-- 签到日历 -->
    <div class="checkin-section">
      <div class="section-header">
        <h3>签到积分</h3>
        <div class="total-points">
          <span>总积分：</span>
          <span class="points">{{ totalPoints }}</span>
        </div>
      </div>
      <div class="calendar">
        <div class="calendar-header">
          <button class="nav-btn" @click="prevMonth">‹</button>
          <span class="month">{{ currentMonth }}月</span>
          <button class="nav-btn" @click="nextMonth">›</button>
        </div>
        <div class="weekdays">
          <span v-for="day in weekdays" :key="day">{{ day }}</span>
        </div>
        <div class="days">
          <div
            v-for="(day, index) in daysInMonth"
            :key="index"
            :class="getDayClass(day)"
            @click="checkIn(day)"
          >
            {{ day.day }}
            <div v-if="day.checked" class="checked-mark">✓</div>
          </div>
        </div>
      </div>
    </div>

    <!-- 收支明细 -->
    <div class="transaction-section">
      <div class="section-header">
        <h3>收支明细</h3>
        <button class="view-all" @click="viewAllTransactions">查看全部</button>
      </div>
      <div class="transactions-list">
        <div
          v-for="transaction in transactions"
          :key="transaction.id"
          class="transaction-item"
        >
          <div class="transaction-icon">
            <span class="icon-emoji">{{ transaction.icon }}</span>
          </div>
          <div class="transaction-info">
            <div class="transaction-title">{{ transaction.title }}</div>
            <div class="transaction-time">{{ transaction.time }}</div>
          </div>
          <div class="transaction-amount" :class="transaction.type">
            {{ transaction.type === 'income' ? '+' : '-' }}¥{{ transaction.amount }}
          </div>
        </div>
      </div>
    </div>

    <!-- 商品瀑布流 -->
    <div class="goods-section">
      <div class="section-header">
        <h3>积分兑换</h3>
        <button class="view-all" @click="viewAllGoods">查看全部</button>
      </div>
      <div class="goods-waterfall">
        <div
          v-for="goods in goodsList"
          :key="goods.id"
          class="goods-item"
          @click="viewGoodsDetail(goods)"
        >
          <div class="goods-image">
            <img :src="goods.image" alt="goods" />
          </div>
          <div class="goods-info">
            <div class="goods-title">{{ goods.title }}</div>
            <div class="goods-price">
              <span class="points">{{ goods.points }}</span>
              <span class="unit">积分</span>
            </div>
          </div>
        </div>
      </div>
    </div>
    </div>
  </div>
</template>

<script>
import { ref, computed, onMounted } from 'vue'

export default {
  name: 'Wallet',
  setup() {
    // 状态管理
    const balanceVisible = ref(true)
    const currentMonth = ref(new Date().getMonth() + 1)
    const currentYear = ref(new Date().getFullYear())

    // Mock数据
    const balance = ref(12345.67)
    const availableBalance = ref(10000.00)
    const income = ref(123.45)
    const rate = ref(3.21)
    const totalPoints = ref(5678)

    // 签到数据
    const checkedDays = ref([1, 3, 5, 7, 9]) // 已签到的日期

    // 收支明细数据
    const transactions = ref([
      {
        id: 1,
        title: '抖音直播收益',
        time: '今天 12:30',
        amount: '123.45',
        type: 'income',
        icon: '📺'
      },
      {
        id: 2,
        title: '转账支出',
        time: '昨天 18:45',
        amount: '500.00',
        type: 'expense',
        icon: '💸'
      },
      {
        id: 3,
        title: '签到积分兑换',
        time: '2024-01-15',
        amount: '10.00',
        type: 'income',
        icon: '🎁'
      },
      {
        id: 4,
        title: '抖音购物',
        time: '2024-01-12',
        amount: '234.56',
        type: 'expense',
        icon: '🛍️'
      }
    ])

    // 商品数据
    const goodsList = ref([
      {
        id: 1,
        title: '抖音定制水杯',
        points: 1280,
        image: 'https://picsum.photos/200/300?random=1'
      },
      {
        id: 2,
        title: '网红同款耳机',
        points: 2560,
        image: 'https://picsum.photos/200/300?random=2'
      },
      {
        id: 3,
        title: '时尚运动手环',
        points: 3840,
        image: 'https://picsum.photos/200/300?random=3'
      },
      {
        id: 4,
        title: '精美笔记本套装',
        points: 890,
        image: 'https://picsum.photos/200/300?random=4'
      },
      {
        id: 5,
        title: '智能手表',
        points: 5120,
        image: 'https://picsum.photos/200/300?random=5'
      },
      {
        id: 6,
        title: '无线蓝牙耳机',
        points: 1990,
        image: 'https://picsum.photos/200/300?random=6'
      }
    ])

    // 计算属性
    const formattedBalance = computed(() => {
      return balance.value.toFixed(2)
    })

    const formattedAvailableBalance = computed(() => {
      return availableBalance.value.toFixed(2)
    })

    const formattedIncome = computed(() => {
      return income.value.toFixed(2)
    })

    const formattedRate = computed(() => {
      return rate.value.toFixed(2) + '%'
    })

    const weekdays = ['日', '一', '二', '三', '四', '五', '六']

    const daysInMonth = computed(() => {
      const days = new Date(currentYear.value, currentMonth.value, 0).getDate()
      const firstDayOfMonth = new Date(currentYear.value, currentMonth.value - 1, 1).getDay()

      const daysArray = []

      // 添加空白单元格
      for (let i = 0; i < firstDayOfMonth; i++) {
        daysArray.push({ day: '', disabled: true, checked: false })
      }

      // 添加日期
      for (let day = 1; day <= days; day++) {
        daysArray.push({
          day: day,
          disabled: day > new Date().getDate() && currentMonth.value === new Date().getMonth() + 1,
          checked: checkedDays.value.includes(day)
        })
      }

      return daysArray
    })

    // 方法
    const toggleBalanceVisible = () => {
      balanceVisible.value = !balanceVisible.value
    }

    const withdraw = () => {
      alert('提现功能开发中...')
    }

    const recharge = () => {
      alert('充值功能开发中...')
    }

    const transfer = () => {
      alert('转账功能开发中...')
    }

    const moreActions = () => {
      alert('更多功能开发中...')
    }

    const prevMonth = () => {
      if (currentMonth.value > 1) {
        currentMonth.value--
      } else {
        currentMonth.value = 12
        currentYear.value--
      }
    }

    const nextMonth = () => {
      if (currentMonth.value < 12) {
        currentMonth.value++
      } else {
        currentMonth.value = 1
        currentYear.value++
      }
    }

    const getDayClass = (day) => {
      const classes = ['day']

      if (day.disabled) {
        classes.push('disabled')
      }

      if (day.checked) {
        classes.push('checked')
      }

      if (day.day === new Date().getDate() &&
          currentMonth.value === new Date().getMonth() + 1) {
        classes.push('today')
      }

      return classes
    }

    const checkIn = (day) => {
      if (day.disabled || day.checked) {
        return
      }

      checkedDays.value.push(day.day)
      totalPoints.value += 10 // 签到获得10积分
      alert('签到成功！获得10积分')
    }

    const viewAllTransactions = () => {
      alert('查看全部收支明细')
    }

    const viewAllGoods = () => {
      alert('查看全部积分商品')
    }

    const viewGoodsDetail = (goods) => {
      alert(`查看商品详情：${goods.title}`)
    }

    const goBack = () => {
      if (window.history.length > 1) {
        window.history.back()
      } else {
        // 如果没有历史记录，跳转到"我的"页面
        window.location.href = '#/me'
      }
    }

    return {
      // 状态
      balanceVisible,
      currentMonth,
      currentYear,

      // 数据
      balance,
      availableBalance,
      income,
      rate,
      totalPoints,
      checkedDays,
      transactions,
      goodsList,

      // 计算属性
      formattedBalance,
      formattedAvailableBalance,
      formattedIncome,
      formattedRate,
      weekdays,
      daysInMonth,

      // 方法
      toggleBalanceVisible,
      withdraw,
      recharge,
      transfer,
      moreActions,
      prevMonth,
      nextMonth,
      getDayClass,
      checkIn,
      viewAllTransactions,
      viewAllGoods,
      viewGoodsDetail,
      goBack
    }
  }
}
</script>

<style scoped lang="less">
@import './Wallet';
</style>
