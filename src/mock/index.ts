import resource from '../assets/data/resource.js'
import posts6 from '@/assets/data/posts6.json'
import { _fetch, cloneDeep, random } from '@/utils'
import { BASE_URL, FILE_URL } from '@/config'
import { useBaseStore } from '@/store/pinia'
import { axiosInstance } from '@/utils/request'
import MockAdapter from 'axios-mock-adapter'

const mock = new MockAdapter(axiosInstance)

function getPage2(params: any): { limit: number; offset: number; pageNo: number } {
  const offset = params.pageNo * params.pageSize
  const limit = params.pageNo * params.pageSize + params.pageSize
  return { limit, offset, pageNo: params.pageNo }
}

let allRecommendPosts = []
let userVideos = []
let allRecommendVideos = posts6.map((v: any) => {
  v.type = 'recommend-video'
  return v
})

// console.log('allRecommendVideos', allRecommendVideos)
// eslint-disable-next-line
const t = [
  {
    type: 'imgs',
    src: `https://imgapi.cn/bing.php`,
    author: {
      unique_id: 1,
      avatar_168x168: {
        url_list: []
      },
      avatar_300x300: {
        url_list: []
      },
      cover_url: [
        {
          url_list: []
        }
      ],
      white_cover_url: [
        {
          url_list: []
        }
      ]
    }
  }
  // {
  //   type: 'user',
  //   src: `https://imgapi.cn/bing.php`,
  //   author: {
  //     unique_id: 2,
  //     avatar_168x168: {
  //       url_list: []
  //     },
  //     avatar_300x300: {
  //       url_list: []
  //     },
  //     cover_url: [
  //       {
  //         url_list: []
  //       }
  //     ],
  //     white_cover_url: [
  //       {
  //         url_list: []
  //       }
  //     ]
  //   }
  // },
  // {
  //   type: 'img',
  //   src: `https://imgapi.cn/bing.php`,
  //   author: {
  //     unique_id: 3,
  //     avatar_168x168: {
  //       url_list: []
  //     },
  //     avatar_300x300: {
  //       url_list: []
  //     },
  //     cover_url: [
  //       {
  //         url_list: []
  //       }
  //     ],
  //     white_cover_url: [
  //       {
  //         url_list: []
  //       }
  //     ]
  //   }
  // }
]

// allRecommendVideos.unshift(...t)
// {
//   type: 'user-imgs',
//   src: `http://douyin.ttentau.top/0.mp4?vframe/jpg/offset/0/w/${document.body.clientWidth}`,
//   author: {
//     unique_id: uniqueId('list_')
//   }
// },
// {
//   type: 'user',
//   src: `http://douyin.ttentau.top/0.mp4?vframe/jpg/offset/0/w/${document.body.clientWidth}`,
//   author: {
//     unique_id: uniqueId('list_')
//   }
// },

async function fetchData() {
  const baseStore = useBaseStore()
  _fetch(BASE_URL + '/data/videos.md').then((r) => {
    r.json().then(async (v) => {
      let userList = cloneDeep(baseStore.users)
      if (!userList.length) {
        await baseStore.init()
        userList = cloneDeep(baseStore.users)
      }
      v = v.map((w) => {
        w.type = 'recommend-video'
        const item: any = userList.find((a) => String(a.uid) === String(w.author_user_id))
        if (item) w.author = item
        return w
      })
      allRecommendVideos = allRecommendVideos.concat(v)
    })
  })
}

//TODO 有个bug，一开始只返回了6条数据，但第二次前端传过来的pageNo是2了，就是会从第10条数据开始返回，导致中间漏了4条
export async function startMock() {
  mock.onGet(/video\/recommended/).reply(async (config) => {
    const { start, pageSize } = config.params
    // console.log('allRecommendVideos', cloneDeep(allRecommendVideos.length), config.params)
    return [
      200,
      {
        data: {
          total: 844,
          list: allRecommendVideos.slice(start, start + pageSize) // list: allRecommendVideos.slice(0, 6),
        },
        code: 200,
        msg: ''
      }
    ]
  })
  mock.onGet(/video\/long\/recommended/).reply(async (config) => {
    const page = getPage2(config.params)
    return [
      200,
      {
        data: {
          total: 844,
          list: allRecommendVideos.slice(page.offset, page.limit)
        },
        code: 200,
        msg: ''
      }
    ]
  })

  mock.onGet(/video\/comments/).reply(async (config) => {
    const videoIds = [
      '7260749400622894336',
      '7128686458763889956',
      '7293100687989148943',
      '6923214072347512068',
      '7005490661592026405',
      '7161000281575148800',
      '7267478481213181238',
      '6686589698707590411',
      '7321200290739326262',
      '7194815099381484860',
      '6826943630775831812',
      '7110263965858549003',
      '7295697246132227343',
      '7270431418822446370',
      '6882368275695586568',
      '7000587983069957383'
    ]
    let id = config.params.id
    if (!videoIds.includes(String(id))) {
      id = videoIds[random(0, videoIds.length - 1)]
    }
    const r2 = await _fetch(`${FILE_URL}/comments/video_id_${id}.md`)
    const v = await r2.json()
    if (v) {
      return [200, { data: v, code: 200 }]
    }
    return [200, { code: 500 }]
  })

  mock.onGet(/video\/private/).reply(async (config) => {
    const page = getPage2(config.params)
    return [
      200,
      {
        data: {
          total: 10,
          list: allRecommendVideos.slice(100, 110).slice(page.offset, page.limit)
        },
        code: 200,
        msg: ''
      }
    ]
  })

  mock.onGet(/video\/like/).reply(async (config) => {
    const page = getPage2(config.params)
    return [
      200,
      {
        data: {
          total: 150,
          list: allRecommendVideos.slice(200, 350).slice(page.offset, page.limit)
        },
        code: 200,
        msg: ''
      }
    ]
  })

  mock.onGet(/video\/my/).reply(async (config) => {
    const page = getPage2(config.params)
    if (!userVideos.length) {
      // let r = await fetch(BASE_URL + '/data/user-71158770.json')
      // let r = await fetch(BASE_URL + '/data/user-8357999.json')
      const r = await _fetch(BASE_URL + '/data/user_video_list/user-12345xiaolaohu.md')
      const list = await r.json()
      const baseStore = useBaseStore()
      const userList = cloneDeep(baseStore.users)

      userVideos = list.map((w) => {
        if (userList.length) {
          const item = userList.find((a) => String(a.uid) === String(w.author_user_id))
          if (item) w.author = item
        }
        return w
      })
    }

    return [
      200,
      {
        data: {
          pageNo: page.pageNo,
          total: userVideos.length,
          list: userVideos.slice(page.offset, page.limit)
        },
        code: 200,
        msg: ''
      }
    ]
  })

  mock.onGet(/video\/history/).reply(async (config) => {
    const page = getPage2(config.params)
    return [
      200,
      {
        data: {
          total: 150,
          list: allRecommendVideos.slice(200, 350).slice(page.offset, page.limit)
        },
        code: 200,
        msg: ''
      }
    ]
  })

  mock.onGet(/user\/collect/).reply(async () => {
    return [
      200,
      {
        data: {
          video: {
            total: 50,
            list: allRecommendVideos.slice(350, 400)
          },
          music: {
            total: resource.music.length,
            list: resource.music
          }
        },
        code: 200,
        msg: ''
      }
    ]
  })

  mock.onGet(/user\/video_list/).reply(async (config) => {
    const id = config.params.id
    const r2 = await _fetch(`${FILE_URL}/user_video_list/user-${id}.md`)
    const v = await r2.json()
    if (v) {
      return [200, { data: v, code: 200 }]
    }
    return [200, { code: 500 }]
  })

  mock.onGet(/user\/panel/).reply(async () => {
    const r2 = await _fetch(BASE_URL + '/data/users.md')
    const v = await r2.json()
    // let item = v.find(a => a.uid === '68310389333')
    // let item = v.find(a => a.uid === '59054327754')
    const item = v.find((a) => a.uid === '2739632844317827')
    if (item) {
      return [200, { data: item, code: 200 }]
    }
    return [200, { code: 500 }]
  })

  mock.onGet(/user\/friends/).reply(async () => {
    const r2 = await _fetch(BASE_URL + '/data/users.md')
    const v = await r2.json()
    return [200, { data: v, code: 200 }]
  })

  mock.onGet(/historyOther/).reply(async (config) => {
    const page = getPage2(config.params)
    return [
      200,
      {
        data: {
          pageNo: page.pageNo,
          total: 0,
          list: []
        },
        code: 200,
        msg: ''
      }
    ]
  })

  mock.onGet(/post\/recommended/).reply(async (config) => {
    const page = getPage2(config.params)

    if (!allRecommendPosts.length) {
      const r = await _fetch(BASE_URL + '/data/posts.md')
      allRecommendPosts = await r.json()
    }
    return [
      200,
      {
        data: {
          pageNo: page.pageNo,
          total: allRecommendPosts.length,
          list: allRecommendPosts.slice(0, 1000).slice(page.offset, page.limit)
        },
        code: 200,
        msg: ''
      }
    ]
  })

  mock.onGet(/shop\/recommended/).reply(async (config) => {
    const page = getPage2(config.params)

    const r2 = await _fetch(BASE_URL + '/data/goods.md')
    const v = await r2.json()
    return [
      200,
      {
        data: {
          total: v.length,
          list: v.slice(page.offset, page.limit)
        },
        code: 200
      }
    ]
  })

  // 模拟订单数据
  let mockOrders = []

  // 生成mock订单数据
  async function generateMockOrders() {
    const r2 = await _fetch(BASE_URL + '/data/goods.md')
    const goods = await r2.json()

    if (goods.length === 0) return

    // 订单状态
    const orderStatuses = [
      'pending_payment',
      'pending_shipment',
      'pending_receipt',
      'completed',
      'cancelled'
    ]

    // 生成10个订单
    for (let i = 0; i < 10; i++) {
      // 随机选择1-3个商品
      const selectedGoods = []
      const numItems = random(1, 3)

      for (let j = 0; j < numItems; j++) {
        const randomGood = goods[random(0, goods.length - 1)]
        selectedGoods.push({
          id: `item_${i}_${j}`,
          name: randomGood.name,
          cover: randomGood.cover,
          price: randomGood.price,
          real_price: randomGood.real_price,
          quantity: random(1, 2) // 随机1-2个数量
        })
      }

      // 计算订单总额
      const totalAmount = selectedGoods.reduce((sum, item) => {
        return sum + (item.real_price || item.price) * item.quantity
      }, 0)

      // 生成随机时间（最近30天内）
      const daysAgo = random(0, 30)
      const orderDate = new Date()
      orderDate.setDate(orderDate.getDate() - daysAgo)
      orderDate.setHours(random(0, 23), random(0, 59), random(0, 59))

      // 创建订单
      const order = {
        orderId: `DO${Date.now()}${String(i).padStart(3, '0')}`,
        status: orderStatuses[random(0, orderStatuses.length - 1)],
        createTime: orderDate.toLocaleString('zh-CN'),
        items: selectedGoods,
        totalAmount: parseFloat(totalAmount.toFixed(2)),
        totalItems: selectedGoods.reduce((sum, item) => sum + item.quantity, 0)
      }

      mockOrders.push(order)
    }
  }

  // 获取订单列表
  mock.onGet(/order\/list/).reply(async (config) => {
    const { status = 'all', pageNo = 0, pageSize = 10 } = config.params

    if (mockOrders.length === 0) {
      await generateMockOrders()
    }

    // 过滤订单状态
    let filteredOrders = mockOrders
    if (status !== 'all') {
      filteredOrders = mockOrders.filter(order => order.status === status)
    }

    // 分页
    const page = getPage2({ pageNo, pageSize })
    const paginatedOrders = filteredOrders.slice(page.offset, page.limit)

    return [
      200,
      {
        data: {
          total: filteredOrders.length,
          list: paginatedOrders
        },
        code: 200,
        msg: ''
      }
    ]
  })

  // 取消订单
  mock.onPost(/order\/.*\/cancel/).reply(async (config) => {
    const orderId = config.url?.match(/\/order\/(.*)\/cancel/)?.[1]

    if (orderId) {
      const orderIndex = mockOrders.findIndex(order => order.orderId === orderId)
      if (orderIndex !== -1) {
        mockOrders[orderIndex].status = 'cancelled'
        return [200, { code: 200, msg: '取消订单成功' }]
      }
    }

    return [200, { code: 500, msg: '取消订单失败' }]
  })

  // 确认收货
  mock.onPost(/order\/.*\/confirm/).reply(async (config) => {
    const orderId = config.url?.match(/\/order\/(.*)\/confirm/)?.[1]

    if (orderId) {
      const orderIndex = mockOrders.findIndex(order => order.orderId === orderId)
      if (orderIndex !== -1) {
        mockOrders[orderIndex].status = 'completed'
        return [200, { code: 200, msg: '确认收货成功' }]
      }
    }

    return [200, { code: 500, msg: '确认收货失败' }]
  })

  // 删除订单
  mock.onPost(/order\/.*\/delete/).reply(async (config) => {
    const orderId = config.url?.match(/\/order\/(.*)\/delete/)?.[1]

    if (orderId) {
      const orderIndex = mockOrders.findIndex(order => order.orderId === orderId)
      if (orderIndex !== -1) {
        mockOrders.splice(orderIndex, 1)
        return [200, { code: 200, msg: '删除订单成功' }]
      }
    }

    return [200, { code: 500, msg: '删除订单失败' }]
  })

  // 获取物流信息
  mock.onGet(/order\/.*\/logistics/).reply(async (config) => {
    // 模拟物流信息
    const logisticsInfo = {
      logisticsCompany: '中通快递',
      logisticsNumber: 'ZT' + Date.now(),
      logisticsStatus: '运输中',
      updateTime: new Date().toLocaleString('zh-CN'),
      logisticsTraces: [
        {
          time: '2024-01-15 10:30:00',
          description: '快递已揽收',
          location: '北京市'
        },
        {
          time: '2024-01-15 15:45:00',
          description: '快递已发出',
          location: '北京市'
        },
        {
          time: '2024-01-16 08:20:00',
          description: '快递已到达目的地城市',
          location: '上海市'
        },
        {
          time: '2024-01-16 14:10:00',
          description: '快递正在派送中',
          location: '上海市'
        }
      ]
    }

    return [200, { data: logisticsInfo, code: 200, msg: '' }]
  })

  setTimeout(fetchData, 1000)
}
