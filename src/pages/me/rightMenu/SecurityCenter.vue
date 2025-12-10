<template>
  <div class="security-center">
    <!-- Header -->
    <div class="security-center-header">
      <div class="header-nav">
        <div class="nav-back" @click="goBack">
          <svg class="icon" viewBox="0 0 1024 1024" version="1.1" xmlns="http://www.w3.org/2000/svg">
            <path d="M691.2 192l-448 448c-12.8 12.8-12.8 32 0 44.8l448 448c12.8 12.8 32 12.8 44.8 0s12.8-32 0-44.8L281.6 512l454.4-454.4c12.8-12.8 12.8-32 0-44.8s-32-12.8-44.8 0z" />
          </svg>
        </div>
        <div class="nav-title">安全中心</div>
        <div class="nav-space"></div>
      </div>
    </div>

    <!-- Security Score Card -->
    <div class="security-score-card">
      <div class="score-header">
        <svg class="score-icon" viewBox="0 0 1024 1024" version="1.1" xmlns="http://www.w3.org/2000/svg">
          <path d="M512 0C230.4 0 0 230.4 0 512s230.4 512 512 512 512-230.4 512-512S793.6 0 512 0z m0 896c-212.48 0-384-171.52-384-384s171.52-384 384-384 384 171.52 384 384-171.52 384-384 384z" />
          <path d="M704 416H320c-35.328 0-64 28.672-64 64v256c0 35.328 28.672 64 64 64h384c35.328 0 64-28.672 64-64V480c0-35.328-28.672-64-64-64z m0 320H320V480h384v256z" />
          <path d="M448 544h128c17.664 0 32-14.336 32-32s-14.336-32-32-32H448c-17.664 0-32 14.336-32 32s14.336 32 32 32z" />
          <path d="M448 640h192c17.664 0 32-14.336 32-32s-14.336-32-32-32H448c-17.664 0-32 14.336-32 32s14.336 32 32 32z" />
        </svg>
        <div class="score-title">账号安全评分</div>
      </div>
      <div class="score-display">
        <div class="score-number" :class="{ 'high': securityScore >= 80, 'medium': securityScore >= 60 && securityScore < 80, 'low': securityScore < 60 }">
          {{ securityScore }}
        </div>
        <div class="score-max">/ 100</div>
      </div>
      <div class="score-description" :class="{ 'high': securityScore >= 80, 'medium': securityScore >= 60 && securityScore < 80, 'low': securityScore < 60 }">
        {{ scoreDescription }}
      </div>
      <div class="security-progress">
        <div class="progress-bar">
          <div class="progress-fill" :class="{ 'high': securityScore >= 80, 'medium': securityScore >= 60 && securityScore < 80, 'low': securityScore < 60 }" :style="{ width: securityScore + '%' }"></div>
        </div>
      </div>
    </div>

    <!-- Security Items List -->
    <div class="security-items">
      <div class="security-item" v-for="item in securityItems" :key="item.id">
        <div class="item-left">
          <div class="item-icon" v-html="item.icon"></div>
          <div class="item-info">
            <div class="item-name">{{ item.name }}</div>
            <div class="item-desc">{{ item.description }}</div>
          </div>
        </div>
        <div class="item-right">
          <div class="item-status" :class="{ 'completed': item.status === 'completed', 'pending': item.status === 'pending' }">
            <span class="status-text">{{ item.status === 'completed' ? '已完成' : '未完成' }}</span>
            <div class="status-indicator"></div>
          </div>
        </div>
      </div>
    </div>

    <!-- Security Tips -->
    <div class="security-tips">
      <div class="tips-header">
        <svg class="tips-icon" viewBox="0 0 1024 1024" version="1.1" xmlns="http://www.w3.org/2000/svg">
          <path d="M512 0C230.4 0 0 230.4 0 512s230.4 512 512 512 512-230.4 512-512S793.6 0 512 0z m0 896c-212.48 0-384-171.52-384-384s171.52-384 384-384 384 171.52 384 384-171.52 384-384 384z" />
          <path d="M512 192c-17.664 0-32 14.336-32 32v256c0 17.664 14.336 32 32 32s32-14.336 32-32V224c0-17.664-14.336-32-32-32z m0 448c-17.664 0-32 14.336-32 32s14.336 32 32 32 32-14.336 32-32-14.336-32-32-32z" />
        </svg>
        <div class="tips-title">安全小贴士</div>
      </div>
      <div class="tips-list">
        <div class="tip-item" v-for="tip in securityTips" :key="tip.id">
          <div class="tip-number">{{ tip.id }}</div>
          <div class="tip-content">{{ tip.content }}</div>
        </div>
      </div>
    </div>
  </div>
</template>

<script setup lang="ts">
import { ref, computed } from 'vue';
import { useRouter } from 'vue-router';

const router = useRouter();

const goBack = () => {
  router.back();
};

const securityItems = ref([
  {
    id: 1,
    name: '认证实名账号',
    description: '完成实名认证，提高账号安全性',
    status: 'completed',
    icon: '<svg class="item-svg" viewBox="0 0 1024 1024"><path d="M512 0C230.4 0 0 230.4 0 512s230.4 512 512 512 512-230.4 512-512S793.6 0 512 0z m0 896c-212.48 0-384-171.52-384-384s171.52-384 384-384 384 171.52 384 384-171.52 384-384 384z"/><path d="M736 512c0-123.52-100.48-224-224-224S288 388.48 288 512s100.48 224 224 224 224-100.48 224-224z m-224 160c-70.613333 0-128-57.386667-128-128s57.386667-128 128-128 128 57.386667 128 128-57.386667 128-128 128z"/><path d="M416 576h192c17.664 0 32-14.336 32-32s-14.336-32-32-32H416c-17.664 0-32 14.336-32 32s14.336 32 32 32z"/></svg>'
  },
  {
    id: 2,
    name: '绑定手机号',
    description: '绑定手机号，用于账号验证和找回',
    status: 'completed',
    icon: '<svg class="item-svg" viewBox="0 0 1024 1024"><path d="M725.333333 234.666667h-426.666666C247.253333 234.666667 213.333333 268.586667 213.333333 320v384c0 51.413333 33.92 85.333333 74.666667 85.333333h426.666666c40.746667 0 74.666667-33.92 74.666667-85.333333V320c0-51.413333-33.92-85.333333-74.666667-85.333333zM512 853.333333c-29.866667 0-53.333333-23.466667-53.333333-53.333333s23.466667-53.333333 53.333333-53.333333 53.333333 23.466667 53.333333 53.333333-23.466667 53.333333-53.333333 53.333333z"/></svg>'
  },
  {
    id: 3,
    name: '绑定银行卡',
    description: '绑定银行卡，用于安全支付和提现',
    status: 'pending',
    icon: '<svg class="item-svg" viewBox="0 0 1024 1024"><path d="M853.333333 320c-29.866667 0-53.333333 23.466667-53.333333 53.333333v298.666667c0 29.866667-23.466667 53.333333-53.333333 53.333333H320c-29.866667 0-53.333333-23.466667-53.333333-53.333333V426.666667c0-29.866667-23.466667-53.333333-53.333333-53.333333S128 396.8 128 426.666667v426.666667c0 70.613333 57.386667 128 128 128h426.666667c70.613333 0 128-57.386667 128-128V426.666667c0-70.613333-57.386667-128-128-128z"/></svg>'
  },
  {
    id: 4,
    name: '设置支付密码',
    description: '设置支付密码，保护资金安全',
    status: 'pending',
    icon: '<svg class="item-svg" viewBox="0 0 1024 1024"><path d="M512 0C230.4 0 0 230.4 0 512s230.4 512 512 512 512-230.4 512-512S793.6 0 512 0z m0 896c-212.48 0-384-171.52-384-384s171.52-384 384-384 384 171.52 384 384-171.52 384-384 384z"/><path d="M640 384H384c-35.328 0-64 28.672-64 64v256c0 35.328 28.672 64 64 64h256c35.328 0 64-28.672 64-64V448c0-35.328-28.672-64-64-64z m0 320H384V448h256v256z"/><path d="M448 544h128c17.664 0 32-14.336 32-32s-14.336-32-32-32H448c-17.664 0-32 14.336-32 32s14.336 32 32 32z"/></svg>'
  },
  {
    id: 5,
    name: '设置登录密码',
    description: '设置复杂登录密码，提高账号安全性',
    status: 'completed',
    icon: '<svg class="item-svg" viewBox="0 0 1024 1024"><path d="M512 0C230.4 0 0 230.4 0 512s230.4 512 512 512 512-230.4 512-512S793.6 0 512 0z m0 896c-212.48 0-384-171.52-384-384s171.52-384 384-384 384 171.52 384 384-171.52 384-384 384z"/><path d="M736 512c0-123.52-100.48-224-224-224S288 388.48 288 512s100.48 224 224 224 224-100.48 224-224z m-224 160c-70.613333 0-128-57.386667-128-128s57.386667-128 128-128 128 57.386667 128 128-57.386667 128-128 128z"/><path d="M448 640h192c17.664 0 32-14.336 32-32s-14.336-32-32-32H448c-17.664 0-32 14.336-32 32s14.336 32 32 32z"/></svg>'
  }
]);

const securityTips = ref([
  {
    id: 1,
    content: '定期修改登录密码，使用复杂密码组合'
  },
  {
    id: 2,
    content: '开启双重验证，提高账号安全性'
  },
  {
    id: 3,
    content: '不要轻易点击陌生人发送的链接'
  },
  {
    id: 4,
    content: '定期检查账号登录记录，发现异常及时处理'
  },
  {
    id: 5,
    content: '不要在公共设备上保存登录状态'
  }
]);

const completedItems = computed(() => {
  return securityItems.value.filter(item => item.status === 'completed').length;
});

const totalItems = computed(() => {
  return securityItems.value.length;
});

const securityScore = computed(() => {
  return Math.round((completedItems.value / totalItems.value) * 100);
});

const scoreDescription = computed(() => {
  if (securityScore.value >= 80) {
    return '您的账号安全等级很高，继续保持良好的安全习惯！';
  } else if (securityScore.value >= 60) {
    return '您的账号安全等级一般，建议完成更多安全设置以提高安全性。';
  } else {
    return '您的账号安全等级较低，存在安全风险，建议立即完成安全设置。';
  }
});
</script>

<style lang="less" scoped>
.security-center {
  min-height: 100vh;
  background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
  padding-bottom: 32px;
  overflow-y: auto;
  -webkit-overflow-scrolling: touch;

  .security-center-header {
    background: rgba(255, 255, 255, 0.95);
    backdrop-filter: blur(10px);
    border-bottom: 1px solid rgba(0, 0, 0, 0.1);
    position: sticky;
    top: 0;
    z-index: 100;

    .header-nav {
      display: flex;
      align-items: center;
      justify-content: space-between;
      height: 64px;
      padding: 0 16px;

      .nav-back {
        width: 36px;
        height: 36px;
        display: flex;
        align-items: center;
        justify-content: center;
        border-radius: 50%;
        background: rgba(0, 0, 0, 0.05);
        cursor: pointer;
        transition: all 0.3s ease;

        &:active {
          background: rgba(0, 0, 0, 0.1);
          transform: scale(0.95);
        }

        .icon {
          width: 18px;
          height: 18px;
          fill: #333;
        }
      }

      .nav-title {
        font-size: 20px;
        font-weight: 600;
        color: #333;
        text-align: center;
        flex: 1;
      }

      .nav-space {
        width: 36px;
      }
    }
  }

  .security-score-card {
    background: rgba(255, 255, 255, 0.95);
    margin: 16px;
    padding: 32px 24px;
    border-radius: 20px;
    box-shadow: 0 8px 24px rgba(0, 0, 0, 0.1);
    text-align: center;

    .score-header {
      display: flex;
      align-items: center;
      justify-content: center;
      gap: 12px;
      margin-bottom: 24px;

      .score-icon {
        width: 36px;
        height: 36px;
        fill: #667eea;
      }

      .score-title {
        font-size: 18px;
        font-weight: 600;
        color: #333;
      }
    }

    .score-display {
      display: flex;
      align-items: baseline;
      justify-content: center;
      gap: 6px;
      margin-bottom: 12px;

      .score-number {
        font-size: 56px;
        font-weight: 800;
        line-height: 1;

        &.high {
          color: #10b981;
        }

        &.medium {
          color: #f59e0b;
        }

        &.low {
          color: #ef4444;
        }
      }

      .score-max {
        font-size: 20px;
        color: #999;
        font-weight: 500;
      }
    }

    .score-description {
      font-size: 15px;
      margin-bottom: 24px;
      font-weight: 500;
      line-height: 1.4;

      &.high {
        color: #10b981;
      }

      &.medium {
        color: #f59e0b;
      }

      &.low {
        color: #ef4444;
      }
    }

    .security-progress {
      .progress-bar {
        width: 100%;
        height: 8px;
        background: rgba(0, 0, 0, 0.1);
        border-radius: 8px;
        overflow: hidden;

        .progress-fill {
          height: 100%;
          transition: all 0.5s ease;
          border-radius: 8px;

          &.high {
            background: linear-gradient(90deg, #10b981 0%, #059669 100%);
          }

          &.medium {
            background: linear-gradient(90deg, #f59e0b 0%, #d97706 100%);
          }

          &.low {
            background: linear-gradient(90deg, #ef4444 0%, #dc2626 100%);
          }
        }
      }
    }
  }

  .security-items {
    background: rgba(255, 255, 255, 0.95);
    margin: 0 16px 16px;
    padding: 24px 16px;
    border-radius: 16px;
    box-shadow: 0 8px 24px rgba(0, 0, 0, 0.1);

    .security-item {
      display: flex;
      align-items: center;
      justify-content: space-between;
      padding: 16px 0;
      border-bottom: 1px solid rgba(0, 0, 0, 0.06);

      &:last-child {
        border-bottom: none;
      }

      .item-left {
        display: flex;
        align-items: center;
        gap: 16px;

        .item-icon {
          width: 44px;
          height: 44px;
          border-radius: 12px;
          display: flex;
          align-items: center;
          justify-content: center;
          background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);

          .item-svg {
            width: 24px;
            height: 24px;
            fill: white;
          }
        }

        .item-info {
          .item-name {
            font-size: 16px;
            font-weight: 600;
            color: #333;
            margin-bottom: 4px;
          }

          .item-desc {
            font-size: 13px;
            color: #666;
            line-height: 1.3;
          }
        }
      }

      .item-right {
        .item-status {
          display: flex;
          align-items: center;
          gap: 8px;
          padding: 8px 16px;
          border-radius: 16px;
          font-size: 14px;
          font-weight: 600;
          transition: all 0.3s ease;

          .status-text {
            color: white;
          }

          .status-indicator {
            width: 8px;
            height: 8px;
            border-radius: 50%;
            background: white;
          }

          &.completed {
            background: linear-gradient(135deg, #10b981 0%, #059669 100%);
            box-shadow: 0 2px 8px rgba(16, 185, 129, 0.3);
          }

          &.pending {
            background: linear-gradient(135deg, #ef4444 0%, #dc2626 100%);
            box-shadow: 0 2px 8px rgba(239, 68, 68, 0.3);
          }
        }
      }
    }
  }

  .security-tips {
    background: rgba(255, 255, 255, 0.95);
    margin: 0 16px 32px;
    padding: 24px 16px;
    border-radius: 16px;
    box-shadow: 0 8px 24px rgba(0, 0, 0, 0.1);

    .tips-header {
      display: flex;
      align-items: center;
      gap: 12px;
      margin-bottom: 24px;

      .tips-icon {
        width: 36px;
        height: 36px;
        fill: #f59e0b;
      }

      .tips-title {
        font-size: 18px;
        font-weight: 600;
        color: #333;
      }
    }

    .tips-list {
      .tip-item {
        display: flex;
        align-items: flex-start;
        gap: 16px;
        padding: 16px 0;
        border-bottom: 1px solid rgba(0, 0, 0, 0.05);

        &:last-child {
          border-bottom: none;
        }

        .tip-number {
          min-width: 28px;
          height: 28px;
          background: linear-gradient(135deg, #f59e0b 0%, #d97706 100%);
          color: white;
          border-radius: 50%;
          display: flex;
          align-items: center;
          justify-content: center;
          font-size: 14px;
          font-weight: 600;
          flex-shrink: 0;
          margin-top: 2px;
        }

        .tip-content {
          flex: 1;
          font-size: 14px;
          color: #333;
          line-height: 1.5;
        }
      }
    }
  }
}
</style>
