<template>
  <div class="customer-service">
    <!-- Header -->
    <div class="customer-service-header">
      <div class="header-nav">
        <div class="nav-back" @click="goBack">
          <svg class="icon" viewBox="0 0 1024 1024" version="1.1" xmlns="http://www.w3.org/2000/svg">
            <path d="M691.2 192l-448 448c-12.8 12.8-12.8 32 0 44.8l448 448c12.8 12.8 32 12.8 44.8 0s12.8-32 0-44.8L281.6 512l454.4-454.4c12.8-12.8 12.8-32 0-44.8s-32-12.8-44.8 0z" />
          </svg>
        </div>
        <div class="nav-title">抖音客服中心</div>
        <div class="nav-space"></div>
      </div>
    </div>

    <!-- Skill Center -->
    <div class="skill-center">
      <div class="section-title">技能中心</div>
      <div class="skill-grid">
        <div class="skill-item" v-for="skill in skills" :key="skill.id" @click="handleSkillClick(skill)">
          <div class="skill-icon" v-html="skill.icon"></div>
          <div class="skill-name">{{ skill.name }}</div>
        </div>
      </div>
    </div>

    <!-- FAQ Section -->
    <div class="faq-section">
      <div class="section-title">常见问题</div>
      <div class="faq-list">
        <div class="faq-item" v-for="faq in faqs" :key="faq.id" @click="toggleFaq(faq.id)">
          <div class="faq-question">
            <span>{{ faq.question }}</span>
            <svg class="faq-arrow" :class="{ 'rotated': faq.expanded }" viewBox="0 0 1024 1024" version="1.1" xmlns="http://www.w3.org/2000/svg">
              <path d="M192 384l320 320 320-320c12.8-12.8 32-12.8 44.8 0s12.8 32 0 44.8l-345.6 345.6c-12.8 12.8-32 12.8-44.8 0L147.2 428.8c-12.8-12.8-12.8-32 0-44.8s32-12.8 44.8 0z" />
            </svg>
          </div>
          <div class="faq-answer" :class="{ 'expanded': faq.expanded }">
            <span>{{ faq.answer }}</span>
          </div>
        </div>
      </div>
    </div>

    <!-- Bottom Service Buttons -->
    <div class="bottom-service">
      <div class="service-btn phone-service">
        <svg class="btn-icon" viewBox="0 0 1024 1024" version="1.1" xmlns="http://www.w3.org/2000/svg">
          <path d="M725.333333 234.666667h-426.666666C247.253333 234.666667 213.333333 268.586667 213.333333 320v384c0 51.413333 33.92 85.333333 74.666667 85.333333h426.666666c40.746667 0 74.666667-33.92 74.666667-85.333333V320c0-51.413333-33.92-85.333333-74.666667-85.333333zM512 853.333333c-29.866667 0-53.333333-23.466667-53.333333-53.333333s23.466667-53.333333 53.333333-53.333333 53.333333 23.466667 53.333333 53.333333-23.466667 53.333333-53.333333 53.333333z" />
        </svg>
        <span class="btn-text">电话客服</span>
      </div>
      <div class="service-btn online-service">
        <svg class="btn-icon" viewBox="0 0 1024 1024" version="1.1" xmlns="http://www.w3.org/2000/svg">
          <path d="M853.333333 320c-29.866667 0-53.333333 23.466667-53.333333 53.333333v298.666667c0 29.866667-23.466667 53.333333-53.333333 53.333333H320c-29.866667 0-53.333333-23.466667-53.333333-53.333333V426.666667c0-29.866667-23.466667-53.333333-53.333333-53.333333S128 396.8 128 426.666667v426.666667c0 70.613333 57.386667 128 128 128h426.666667c70.613333 0 128-57.386667 128-128V426.666667c0-70.613333-57.386667-128-128-128z" />
        </svg>
        <span class="btn-text">在线客服</span>
      </div>
    </div>
  </div>
</template>

<script setup lang="ts">
import { ref } from 'vue';
import { useRouter } from 'vue-router';

const router = useRouter();

const goBack = () => {
  router.back();
};

const skills = ref([
  {
    id: 1,
    name: '处罚申诉',
    icon: '<svg class="skill-svg" viewBox="0 0 1024 1024"><path d="M512 0C230.4 0 0 230.4 0 512s230.4 512 512 512 512-230.4 512-512S793.6 0 512 0z m0 896c-212.48 0-384-171.52-384-384s171.52-384 384-384 384 171.52 384 384-171.52 384-384 384z"/><path d="M512 192c-17.664 0-32 14.336-32 32v256c0 17.664 14.336 32 32 32s32-14.336 32-32V224c0-17.664-14.336-32-32-32z m0 448c-17.664 0-32 14.336-32 32s14.336 32 32 32 32-14.336 32-32-14.336-32-32-32z"/></svg>'
  },
  {
    id: 2,
    name: '举报中心',
    icon: '<svg class="skill-svg" viewBox="0 0 1024 1024"><path d="M512 0C230.4 0 0 230.4 0 512s230.4 512 512 512 512-230.4 512-512S793.6 0 512 0z m0 896c-212.48 0-384-171.52-384-384s171.52-384 384-384 384 171.52 384 384-171.52 384-384 384z"/><path d="M512 256c-123.52 0-224 100.48-224 224s100.48 224 224 224 224-100.48 224-224S635.52 256 512 256z m0 384c-88.32 0-160-71.68-160-160s71.68-160 160-160 160 71.68 160 160-71.68 160-160 160z"/><path d="M512 352c-17.664 0-32 14.336-32 32s14.336 32 32 32 32-14.336 32-32-14.336-32-32-32z"/></svg>'
  },
  {
    id: 3,
    name: '安全中心',
    icon: '<svg class="skill-svg" viewBox="0 0 1024 1024"><path d="M512 0C230.4 0 0 230.4 0 512s230.4 512 512 512 512-230.4 512-512S793.6 0 512 0z m0 896c-212.48 0-384-171.52-384-384s171.52-384 384-384 384 171.52 384 384-171.52 384-384 384z"/><path d="M768 512c0-136.96-111.04-248-248-248S272 375.04 272 512s111.04 248 248 248 248-111.04 248-248z m-248 192c-88.32 0-160-71.68-160-160s71.68-160 160-160 160 71.68 160 160-71.68 160-160 160z"/><path d="M512 384c-17.664 0-32 14.336-32 32v160c0 17.664 14.336 32 32 32s32-14.336 32-32V416c0-17.664-14.336-32-32-32z"/></svg>',
    clickable: true
  },
  {
    id: 4,
    name: '验证助手',
    icon: '<svg class="skill-svg" viewBox="0 0 1024 1024"><path d="M512 0C230.4 0 0 230.4 0 512s230.4 512 512 512 512-230.4 512-512S793.6 0 512 0z m0 896c-212.48 0-384-171.52-384-384s171.52-384 384-384 384 171.52 384 384-171.52 384-384 384z"/><path d="M704 384L448 640l-192-192c-12.8-12.8-32-12.8-44.8 0s-12.8 32 0 44.8l224 224c12.8 12.8 32 12.8 44.8 0l288-288c12.8-12.8 12.8-32 0-44.8s-32-12.8-44.8 0z"/></svg>'
  },
  {
    id: 5,
    name: '红包',
    icon: '<svg class="skill-svg" viewBox="0 0 1024 1024"><path d="M512 0C230.4 0 0 230.4 0 512s230.4 512 512 512 512-230.4 512-512S793.6 0 512 0z m0 896c-212.48 0-384-171.52-384-384s171.52-384 384-384 384 171.52 384 384-171.52 384-384 384z"/><path d="M640 320H384c-70.613333 0-128 57.386667-128 128v192c0 70.613333 57.386667 128 128 128h256c70.613333 0 128-57.386667 128-128V448c0-70.613333-57.386667-128-128-128z m0 512H384c-29.866667 0-53.333333-23.466667-53.333333-53.333333V448c0-29.866667 23.466667-53.333333 53.333333-53.333333h256c29.866667 0 53.333333 23.466667 53.333333 53.333333v448c0 29.866667-23.466667 53.333333-53.333333 53.333333z"/><path d="M512 480c-17.664 0-32 14.336-32 32v160c0 17.664 14.336 32 32 32s32-14.336 32-32V512c0-17.664-14.336-32-32-32z"/></svg>'
  },
  {
    id: 6,
    name: '我要带货',
    icon: '<svg class="skill-svg" viewBox="0 0 1024 1024"><path d="M512 0C230.4 0 0 230.4 0 512s230.4 512 512 512 512-230.4 512-512S793.6 0 512 0z m0 896c-212.48 0-384-171.52-384-384s171.52-384 384-384 384 171.52 384 384-171.52 384-384 384z"/><path d="M704 384H320c-35.328 0-64 28.672-64 64v256c0 35.328 28.672 64 64 64h384c35.328 0 64-28.672 64-64V448c0-35.328-28.672-64-64-64z m0 384H320V448h384v320z"/><path d="M480 576c-17.664 0-32 14.336-32 32s14.336 32 32 32 32-14.336 32-32-14.336-32-32-32z"/><path d="M640 576c-17.664 0-32 14.336-32 32s14.336 32 32 32 32-14.336 32-32-14.336-32-32-32z"/></svg>'
  },
  {
    id: 7,
    name: '作品分析',
    icon: '<svg class="skill-svg" viewBox="0 0 1024 1024"><path d="M512 0C230.4 0 0 230.4 0 512s230.4 512 512 512 512-230.4 512-512S793.6 0 512 0z m0 896c-212.48 0-384-171.52-384-384s171.52-384 384-384 384 171.52 384 384-171.52 384-384 384z"/><path d="M640 384H384c-35.328 0-64 28.672-64 64v256c0 35.328 28.672 64 64 64h256c35.328 0 64-28.672 64-64V448c0-35.328-28.672-64-64-64z m0 320H384V448h256v256z"/><path d="M416 512h192c17.664 0 32-14.336 32-32s-14.336-32-32-32H416c-17.664 0-32 14.336-32 32s14.336 32 32 32z"/><path d="M416 608h128c17.664 0 32-14.336 32-32s-14.336-32-32-32H416c-17.664 0-32 14.336-32 32s14.336 32 32 32z"/></svg>'
  },
  {
    id: 8,
    name: '账号找回',
    icon: '<svg class="skill-svg" viewBox="0 0 1024 1024"><path d="M512 0C230.4 0 0 230.4 0 512s230.4 512 512 512 512-230.4 512-512S793.6 0 512 0z m0 896c-212.48 0-384-171.52-384-384s171.52-384 384-384 384 171.52 384 384-171.52 384-384 384z"/><path d="M736 512c0-123.52-100.48-224-224-224S288 388.48 288 512s100.48 224 224 224 224-100.48 224-224z m-224 160c-70.613333 0-128-57.386667-128-128s57.386667-128 128-128 128 57.386667 128 128-57.386667 128-128 128z"/><path d="M416 576h192c17.664 0 32-14.336 32-32s-14.336-32-32-32H416c-17.664 0-32 14.336-32 32s14.336 32 32 32z"/></svg>'
  },
  {
    id: 9,
    name: '账号安全',
    icon: '<svg class="skill-svg" viewBox="0 0 1024 1024"><path d="M512 0C230.4 0 0 230.4 0 512s230.4 512 512 512 512-230.4 512-512S793.6 0 512 0z m0 896c-212.48 0-384-171.52-384-384s171.52-384 384-384 384 171.52 384 384-171.52 384-384 384z"/><path d="M704 416H320c-35.328 0-64 28.672-64 64v256c0 35.328 28.672 64 64 64h384c35.328 0 64-28.672 64-64V480c0-35.328-28.672-64-64-64z m0 320H320V480h384v256z"/><path d="M448 544h128c17.664 0 32-14.336 32-32s-14.336-32-32-32H448c-17.664 0-32 14.336-32 32s14.336 32 32 32z"/><path d="M448 640h192c17.664 0 32-14.336 32-32s-14.336-32-32-32H448c-17.664 0-32 14.336-32 32s14.336 32 32 32z"/></svg>'
  }
]);

const faqs = ref([
  {
    id: 1,
    question: '如何修改个人资料？',
    answer: '您可以在"我的"页面点击个人头像进入个人资料页面，然后点击编辑按钮进行修改。',
    expanded: false
  },
  {
    id: 2,
    question: '为什么我的视频无法发布？',
    answer: '视频无法发布可能有多种原因：1. 视频内容违反社区规范；2. 网络连接问题；3. 视频格式不支持。建议您检查视频内容和网络连接，确保视频格式符合要求。',
    expanded: false
  },
  {
    id: 3,
    question: '如何找回账号密码？',
    answer: '您可以在登录页面点击"忘记密码"，然后按照提示通过手机号或邮箱进行验证，重置账号密码。',
    expanded: false
  },
  {
    id: 4,
    question: '为什么我的账号被封禁？',
    answer: '账号被封禁通常是因为违反了抖音社区规范，包括但不限于发布违规内容、恶意营销、侵犯他人权益等。您可以通过客服中心的"处罚申诉"功能提交申诉。',
    expanded: false
  },
  {
    id: 5,
    question: '如何开通直播功能？',
    answer: '开通直播功能需要满足以下条件：1. 账号完成实名认证；2. 账号状态正常；3. 满足平台的其他要求。您可以在"我要带货"页面申请开通直播功能。',
    expanded: false
  }
]);

const toggleFaq = (id: number) => {
  const faq = faqs.value.find(f => f.id === id);
  if (faq) {
    faq.expanded = !faq.expanded;
  }
};

const handleSkillClick = (skill: any) => {
  if (skill.id === 3) { // 安全中心的ID是3
    router.push('/me/security-center');
  }
};
</script>

<style lang="less" scoped>
.customer-service {
  min-height: 100vh;
  background: linear-gradient(135deg, #f5f7fa 0%, #c3cfe2 100%);
  overflow-y: auto;
  -webkit-overflow-scrolling: touch;

  .customer-service-header {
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

  .skill-center {
    background: rgba(255, 255, 255, 0.95);
    margin: 16px;
    padding: 24px 16px;
    border-radius: 16px;
    box-shadow: 0 4px 16px rgba(0, 0, 0, 0.06);

    .section-title {
      font-size: 18px;
      font-weight: 600;
      color: #333;
      margin-bottom: 20px;
      padding: 0 8px;
    }

    .skill-grid {
      display: grid;
      grid-template-columns: repeat(4, 1fr);
      gap: 16px;
      padding: 0 8px;

      .skill-item {
        display: flex;
        flex-direction: column;
        align-items: center;
        cursor: pointer;
        padding: 12px 8px;
        border-radius: 12px;
        transition: all 0.3s ease;

        &:hover {
          background: rgba(0, 0, 0, 0.05);
          transform: translateY(-2px);
        }

        .skill-icon {
          width: 40px;
          height: 40px;
          margin-bottom: 8px;
          border-radius: 10px;
          display: flex;
          align-items: center;
          justify-content: center;
          background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);

          .skill-svg {
            width: 22px;
            height: 22px;
            fill: white;
          }
        }

        .skill-name {
          font-size: 12px;
          color: #333;
          text-align: center;
          font-weight: 500;
          line-height: 1.3;
        }
      }
    }
  }

  .faq-section {
    background: rgba(255, 255, 255, 0.95);
    margin: 0 16px 16px;
    padding: 24px 16px;
    border-radius: 16px;
    box-shadow: 0 4px 16px rgba(0, 0, 0, 0.06);

    .section-title {
      font-size: 18px;
      font-weight: 600;
      color: #333;
      margin-bottom: 20px;
      padding: 0 8px;
    }

    .faq-list {
      .faq-item {
        border-bottom: 1px solid rgba(0, 0, 0, 0.06);

        &:last-child {
          border-bottom: none;
        }

        .faq-question {
          display: flex;
          align-items: center;
          justify-content: space-between;
          padding: 16px 8px;
          cursor: pointer;
          font-size: 15px;
          color: #333;
          font-weight: 500;

          .faq-arrow {
            width: 16px;
            height: 16px;
            fill: #999;
            transition: all 0.3s ease;

            &.rotated {
              transform: rotate(180deg);
              fill: #667eea;
            }
          }
        }

        .faq-answer {
          max-height: 0;
          overflow: hidden;
          transition: max-height 0.3s ease, padding 0.3s ease;
          font-size: 14px;
          color: #666;
          line-height: 1.5;

          &.expanded {
            max-height: 300px;
            padding: 0 8px 16px;
          }
        }
      }
    }
  }

  .bottom-service {
    display: flex;
    margin: 0 16px 32px;
    gap: 12px;

    .service-btn {
      flex: 1;
      display: flex;
      align-items: center;
      justify-content: center;
      gap: 8px;
      padding: 16px;
      border-radius: 12px;
      font-size: 15px;
      font-weight: 600;
      cursor: pointer;
      transition: all 0.3s ease;
      box-shadow: 0 4px 16px rgba(0, 0, 0, 0.08);

      .btn-icon {
        width: 22px;
        height: 22px;
        fill: white;
      }

      .btn-text {
        color: white;
      }
    }

    .phone-service {
      background: linear-gradient(135deg, #f093fb 0%, #f5576c 100%);

      &:active {
        transform: scale(0.95);
      }
    }

    .online-service {
      background: linear-gradient(135deg, #4facfe 0%, #00f2fe 100%);

      &:active {
        transform: scale(0.95);
      }
    }
  }
}
</style>
