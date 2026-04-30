import { gameCategories, players } from '@/mock/data'

const apiBaseUrl = '/api'

class ApiService {
  constructor() {
    this.baseUrl = apiBaseUrl
  }

  async request(url, options = {}) {
    const mockDelay = Math.random() * 300 + 100
    await new Promise(resolve => setTimeout(resolve, mockDelay))
    return this.mockData(url, options)
  }

  mockData(url, options) {
    const method = options.method || 'GET'
    const body = options.body ? JSON.parse(options.body) : {}

    if (url.includes('/login') && method === 'POST') {
      const { phone, password } = body
      if (phone && password) {
        return {
          code: 200,
          data: {
            id: Date.now(),
            phone,
            nickname: '玩家' + phone.slice(-4),
            avatar: 'https://trae-api-cn.mchost.guru/api/ide/v1/text_to_image?prompt=default%20user%20avatar%20portrait%20simple%20design&image_size=square'
          },
          message: '登录成功'
        }
      }
      return { code: 400, message: '手机号或密码错误' }
    }

    if (url.includes('/register') && method === 'POST') {
      const { phone, password, nickname } = body
      if (phone && password) {
        return {
          code: 200,
          data: {
            id: Date.now(),
            phone,
            nickname: nickname || '玩家' + phone.slice(-4),
            avatar: 'https://trae-api-cn.mchost.guru/api/ide/v1/text_to_image?prompt=default%20user%20avatar%20portrait%20simple%20design&image_size=square'
          },
          message: '注册成功'
        }
      }
      return { code: 400, message: '注册失败' }
    }

    if (url.includes('/games') && method === 'GET') {
      return {
        code: 200,
        data: gameCategories,
        message: '获取成功'
      }
    }

    if (url.includes('/players') && method === 'GET') {
      const urlParams = new URLSearchParams(url.split('?')[1] || '')
      const gameId = urlParams.get('gameId')
      const sort = urlParams.get('sort')
      const minPrice = urlParams.get('minPrice')
      const maxPrice = urlParams.get('maxPrice')
      const page = parseInt(urlParams.get('page')) || 1
      const pageSize = parseInt(urlParams.get('pageSize')) || 10

      let result = [...players]

      if (gameId && gameId !== '0') {
        result = result.filter(p => p.gameId === parseInt(gameId))
      }

      if (minPrice) {
        result = result.filter(p => p.pricePerHour >= parseInt(minPrice))
      }
      if (maxPrice) {
        result = result.filter(p => p.pricePerHour <= parseInt(maxPrice))
      }

      if (sort === 'price-asc') {
        result.sort((a, b) => a.pricePerHour - b.pricePerHour)
      } else if (sort === 'price-desc') {
        result.sort((a, b) => b.pricePerHour - a.pricePerHour)
      } else if (sort === 'popular') {
        result.sort((a, b) => b.totalOrders - a.totalOrders)
      } else {
        result.sort((a, b) => b.goodRate - a.goodRate)
      }

      const total = result.length
      const start = (page - 1) * pageSize
      const end = start + pageSize
      const paginated = result.slice(start, end)

      return {
        code: 200,
        data: {
          list: paginated,
          total,
          page,
          pageSize,
          hasMore: end < total
        },
        message: '获取成功'
      }
    }

    if (url.includes('/players/') && method === 'GET') {
      const id = parseInt(url.split('/players/')[1])
      const player = players.find(p => p.id === id)
      if (player) {
        return {
          code: 200,
          data: player,
          message: '获取成功'
        }
      }
      return { code: 404, message: '陪玩不存在' }
    }

    if (url.includes('/hot-players') && method === 'GET') {
      const hotPlayers = players.filter(p => p.isHot)
      return {
        code: 200,
        data: hotPlayers,
        message: '获取成功'
      }
    }

    if (url.includes('/recommended-players') && method === 'GET') {
      const recommended = players.filter(p => p.isRecommended)
      return {
        code: 200,
        data: recommended,
        message: '获取成功'
      }
    }

    if (url.includes('/order') && method === 'POST') {
      return {
        code: 200,
        data: {
          orderId: Date.now(),
          status: 'success'
        },
        message: '下单成功'
      }
    }

    return {
      code: 404,
      message: '接口不存在'
    }
  }

  async login(phone, password) {
    return this.request(`${this.baseUrl}/login`, {
      method: 'POST',
      body: JSON.stringify({ phone, password })
    })
  }

  async register(phone, password, nickname) {
    return this.request(`${this.baseUrl}/register`, {
      method: 'POST',
      body: JSON.stringify({ phone, password, nickname })
    })
  }

  async getGameCategories() {
    return this.request(`${this.baseUrl}/games`)
  }

  async getPlayers(params = {}) {
    const queryString = new URLSearchParams(params).toString()
    return this.request(`${this.baseUrl}/players?${queryString}`)
  }

  async getPlayerById(id) {
    return this.request(`${this.baseUrl}/players/${id}`)
  }

  async getHotPlayers() {
    return this.request(`${this.baseUrl}/hot-players`)
  }

  async getRecommendedPlayers() {
    return this.request(`${this.baseUrl}/recommended-players`)
  }

  async createOrder(orderData) {
    return this.request(`${this.baseUrl}/order`, {
      method: 'POST',
      body: JSON.stringify(orderData)
    })
  }
}

const api = new ApiService()
export default api
