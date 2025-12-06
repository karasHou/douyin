<template>
  <div id="Notifications">
    <BaseHeader :isFixed="false">
      <template v-slot:center>
        <span class="f16">通知消息</span>
      </template>
    </BaseHeader>

    <Loading v-if="data.loading" />
    <div class="content" v-else>
      <!-- 筛选条件区域 -->
      <div class="filter-section">
        <div class="filter-tabs">
          <div
            v-for="(filter, index) in filterOptions"
            :key="index"
            class="filter-tab"
            :class="{ active: currentFilter === filter.value }"
            @click="toggleFilterPopup(filter.value)"
          >
            {{ filter.label }}
            <Icon
              icon="tabler:chevron-down"
              :class="{ 'rotated': currentFilter === filter.value && showFilterPopup }"
            />
          </div>
        </div>
      </div>

      <!-- 筛选弹窗 -->
      <BaseMask v-if="showFilterPopup" @click="closeFilterPopup" />
      <div class="filter-popup" v-if="showFilterPopup">
        <div class="popup-content">
          <div
            v-for="(filter, index) in filterOptions"
            :key="index"
            class="filter-option"
            :class="{ active: currentFilter === filter.value }"
            @click="selectFilter(filter.value)"
          >
            <span>{{ filter.label }}</span>
            <Icon
              icon="tabler:check"
              v-if="currentFilter === filter.value"
              class="check-icon"
            />
          </div>
        </div>
      </div>

      <!-- 消息列表 -->
      <Scroll ref="mainScroll">
        <div class="messages-list">
          <NoMore />
          <div
            v-for="(message, index) in filteredMessages"
            :key="message.id"
            class="message-card"
            @click="viewMessageDetail(message)"
          >
            <div class="card-header">
              <div class="sender-info">
                <Icon
                  :icon="message.icon"
                  class="sender-icon"
                  :style="{ color: message.iconColor }"
                />
                <span class="sender-name">{{ message.sender }}</span>
                <span v-if="message.isOfficial" class="official-tag">官方</span>
              </div>
              <div class="message-time">
                {{ message.time }}
                <div v-if="!message.read" class="unread-dot"></div>
              </div>
            </div>
            <div class="card-content">
              <div class="message-title">{{ message.title }}</div>
              <div class="message-preview">{{ message.content }}</div>
            </div>
          </div>
        </div>
      </Scroll>
    </div>
  </div>
</template>

<script setup lang="ts">
import { nextTick, onMounted, reactive, ref, computed } from 'vue'
import Scroll from '@/components/Scroll.vue'
import { useNav } from '@/utils/hooks/useNav.js'
import { _no, _sleep } from '@/utils'
import { useScroll } from '@/utils/hooks/useScroll'

defineOptions({
  name: 'Notifications'
})

const mainScroll = useScroll()
const nav = useNav()

// 筛选选项
const filterOptions = [
  { label: '全部消息', value: 'all' },
  { label: '系统通知', value: 'system' },
  { label: '用户消息', value: 'user' },
  { label: '安全信息', value: 'security' },
  { label: '活动通知', value: 'activity' }
]

const data = reactive({
  loading: false,
  messages: [] as Message[],
  currentFilter: 'all',
  showFilterPopup: false
})

// 消息类型定义
interface Message {
  id: string
  type: 'system' | 'user' | 'security' | 'activity'
  sender: string
  title: string
  content: string
  time: string
  read: boolean
  isOfficial: boolean
  icon: string
  iconColor: string
}

// 模拟数据
const mockMessages: Message[] = [
  {
    id: '1',
    type: 'system',
    sender: '系统通知',
    title: '应用更新提醒',
    content: '抖音已更新至最新版本，新增多项功能和优化。',
    time: '2021-10-15 14:30',
    read: false,
    isOfficial: true,
    icon: 'tabler:device-desktop-up',
    iconColor: '#4CAF50'
  },
  {
    id: '2',
    type: 'user',
    sender: '张三',
    title: '张三关注了你',
    content: '用户张三已关注你，点击查看详情。',
    time: '2021-10-15 13:20',
    read: false,
    isOfficial: false,
    icon: 'tabler:user-plus',
    iconColor: '#2196F3'
  },
  {
    id: '3',
    type: 'security',
    sender: '安全中心',
    title: '账号登录提醒',
    content: '您的账号在新设备上登录，如非本人操作请及时修改密码。',
    time: '2021-10-15 12:15',
    read: true,
    isOfficial: true,
    icon: 'tabler:shield-check',
    iconColor: '#FF9800'
  },
  {
    id: '4',
    type: 'activity',
    sender: '活动通知',
    title: '新活动上线',
    content: '参与\"秋日摄影大赛\"，赢取丰厚奖品！',
    time: '2021-10-15 11:00',
    read: false,
    isOfficial: true,
    icon: 'tabler:gift',
    iconColor: '#E91E63'
  },
  {
    id: '5',
    type: 'system',
    sender: '系统维护',
    title: '服务器维护通知',
    content: '系统将于今晚22:00-24:00进行维护，期间可能影响部分功能使用。',
    time: '2021-10-15 10:00',
    read: true,
    isOfficial: true,
    icon: 'tabler:settings',
    iconColor: '#607D8B'
  },
  {
    id: '6',
    type: 'user',
    sender: '李四',
    title: '李四点赞了你的视频',
    content: '用户李四点赞了你的作品《秋日美景》。',
    time: '2021-10-14 20:30',
    read: true,
    isOfficial: false,
    icon: 'tabler:heart',
    iconColor: '#FF5722'
  },
  {
    id: '7',
    type: 'security',
    sender: '安全提醒',
    title: '密码安全建议',
    content: '您的密码已使用超过3个月，建议及时修改以保障账号安全。',
    time: '2021-10-14 18:00',
    read: false,
    isOfficial: true,
    icon: 'tabler:lock',
    iconColor: '#9C27B0'
  },
  {
    id: '8',
    type: 'activity',
    sender: '福利中心',
    title: '签到领红包',
    content: '连续签到7天，即可领取大额红包奖励！',
    time: '2021-10-14 16:20',
    read: true,
    isOfficial: true,
    icon: 'tabler:calendar-check',
    iconColor: '#3F51B5'
  },
  {
    id: '9',
    type: 'system',
    sender: '功能更新',
    title: '新增私信功能',
    content: '现在可以通过私信与其他用户进行一对一交流了。',
    time: '2021-10-14 15:00',
    read: true,
    isOfficial: true,
    icon: 'tabler:message-circle',
    iconColor: '#00BCD4'
  },
  {
    id: '10',
    type: 'user',
    sender: '王五',
    title: '王五评论了你的视频',
    content: '王五:这个视频拍得真不错，景色很美！',
    time: '2021-10-14 14:15',
    read: false,
    isOfficial: false,
    icon: 'tabler:message',
    iconColor: '#FFC107'
  },
  {
    id: '11',
    type: 'security',
    sender: '异常登录检测',
    title: '异常登录尝试',
    content: '检测到有异常登录尝试，已暂时限制登录，如有疑问请联系客服。',
    time: '2021-10-14 13:00',
    read: false,
    isOfficial: true,
    icon: 'tabler:shield-alert',
    iconColor: '#F44336'
  }
]

// 计算筛选后的消息
const filteredMessages = computed(() => {
  if (data.currentFilter === 'all') {
    return data.messages
  }
  return data.messages.filter(msg => msg.type === data.currentFilter)
})

onMounted(() => {
  getData()
})

async function getData() {
  data.loading = true
  await _sleep(500)
  data.messages = [...mockMessages]
  data.loading = false
  await nextTick()
}

function toggleFilterPopup(filterValue: string) {
  if (data.currentFilter === filterValue) {
    data.showFilterPopup = !data.showFilterPopup
  } else {
    selectFilter(filterValue)
  }
}

function selectFilter(filterValue: string) {
  data.currentFilter = filterValue
  data.showFilterPopup = false
}

function closeFilterPopup() {
  data.showFilterPopup = false
}

function viewMessageDetail(message: Message) {
  // 标记消息为已读
  message.read = true
  // TODO: 可以在这里打开消息详情页面
  _no()
}
</script>

<style scoped lang="less">
@import '../../../assets/less/index';

#Notifications {
  position: fixed;
  left: 0;
  right: 0;
  bottom: 0;
  top: 0;
  color: white;
  font-size: 14rem;
  background: var(--main-bg);

  .content {
    height: calc(var(--vh, 1vh) * 100 - var(--common-header-height));
    box-sizing: border-box;

    .filter-section {
      background: var(--msg-subpage-card-bg);
      border-bottom: 1px solid var(--line-color);

      .filter-tabs {
        display: flex;
        padding: 0 15rem;

        .filter-tab {
          flex: 1;
          display: flex;
          align-items: center;
          justify-content: center;
          height: 48rem;
          font-size: 14rem;
          color: var(--second-text-color);
          position: relative;
          transition: all 0.3s;

          &.active {
            color: white;
          }

          svg {
            margin-left: 5rem;
            font-size: 12rem;
            transition: transform 0.3s;

            &.rotated {
              transform: rotate(180deg);
            }
          }
        }
      }
    }

    .filter-popup {
      position: fixed;
      top: calc(var(--common-header-height) + 48rem);
      left: 15rem;
      right: 15rem;
      z-index: 10;
      background: var(--msg-subpage-card-bg);
      border-radius: 8rem;
      box-shadow: 0 4rem 12rem rgba(0, 0, 0, 0.3);

      .popup-content {
        padding: 10rem 0;

        .filter-option {
          display: flex;
          align-items: center;
          justify-content: space-between;
          padding: 15rem 20rem;
          font-size: 14rem;
          color: var(--second-text-color);
          transition: all 0.3s;

          &.active {
            color: white;
          }

          .check-icon {
            font-size: 16rem;
            color: var(--primary-btn-color);
          }
        }
      }
    }

    .scroll {
      height: calc(var(--vh, 1vh) * 100 - var(--common-header-height) - 48rem);
    }

    .messages-list {
      padding: 10rem;

      .message-card {
        background: var(--msg-subpage-card-bg);
        border-radius: 12rem;
        padding: 20rem;
        margin-bottom: 15rem;
        transition: all 0.3s;

        &:active {
          background: rgba(255, 255, 255, 0.05);
        }

        .card-header {
          display: flex;
          justify-content: space-between;
          align-items: flex-start;
          margin-bottom: 15rem;

          .sender-info {
            display: flex;
            align-items: center;

            .sender-icon {
              font-size: 24rem;
              margin-right: 12rem;
            }

            .sender-name {
              font-size: 16rem;
              color: white;
              margin-right: 8rem;
            }

            .official-tag {
              font-size: 10rem;
              background: var(--second-btn-color-tran);
              color: var(--second-text-color);
              padding: 2rem 5rem;
              border-radius: 2rem;
            }
          }

          .message-time {
            display: flex;
            align-items: center;
            font-size: 12rem;
            color: var(--second-text-color);

            .unread-dot {
              width: 8rem;
              height: 8rem;
              background: var(--primary-btn-color);
              border-radius: 50%;
              margin-left: 5rem;
            }
          }
        }

        .card-content {
          .message-title {
            font-size: 16rem;
            color: white;
            margin-bottom: 8rem;
            font-weight: 500;
          }

          .message-preview {
            font-size: 14rem;
            color: var(--second-text-color);
            line-height: 1.5;
            word-break: break-all;
          }
        }
      }
    }
  }
}
</style>
