<template>
  <div class="detail-page">
    <div class="detail-header">
      <div class="header-left" @click="goBack">
        <span class="back-icon">←</span>
      </div>
      <div class="header-title">陪玩详情</div>
      <div class="header-right" @click="toggleFavorite">
        <span class="favorite-icon">{{ isFavorite ? '❤️' : '🤍' }}</span>
      </div>
    </div>
    
    <div class="scroll-container">
      <div class="profile-section card">
        <div class="profile-top">
          <div class="profile-avatar">
            <img :src="player.avatar || defaultPlayer.avatar" :alt="player.nickname || '陪玩'" />
            <div class="profile-gender" :class="player.gender || 'unknown'">
              {{ player.gender === 'male' ? '♂' : player.gender === 'female' ? '♀' : '?' }}
            </div>
          </div>
          <div class="profile-info">
            <div class="profile-name">
              <span class="name-text">{{ player.nickname || '加载中...' }}</span>
              <span class="age-badge">{{ player.age || 0 }}岁</span>
            </div>
            <div class="profile-game">
              <span class="game-icon">🎮</span>
              <span class="game-name">{{ player.gameName || '游戏' }}</span>
              <span class="rank-badge">{{ player.rank || '段位' }}</span>
            </div>
            <div class="profile-tags">
              <span class="tag" v-for="(tag, index) in (player.tags || [])" :key="index">{{ tag }}</span>
            </div>
          </div>
        </div>
        
        <div class="profile-stats">
          <div class="stat-item">
            <div class="stat-value">{{ player.orderRate || 0 }}%</div>
            <div class="stat-label">接单率</div>
          </div>
          <div class="stat-divider"></div>
          <div class="stat-item">
            <div class="stat-value">{{ player.goodRate || 0 }}%</div>
            <div class="stat-label">好评率</div>
          </div>
          <div class="stat-divider"></div>
          <div class="stat-item">
            <div class="stat-value">{{ player.totalOrders || 0 }}</div>
            <div class="stat-label">完成订单</div>
          </div>
        </div>
      </div>
      
      <div class="intro-section card">
        <div class="section-title">
          <span class="title-icon">📝</span>
          <span class="title-text">自我介绍</span>
        </div>
        <div class="intro-content">
          {{ player.introduction || '暂无介绍' }}
        </div>
      </div>
      
      <div class="price-section card">
        <div class="section-title">
          <span class="title-icon">💰</span>
          <span class="title-text">收费标准</span>
        </div>
        <div class="price-options">
          <div class="price-card" @click="selectPriceType('hour')">
            <div class="price-header">
              <span class="price-type-icon">⏰</span>
              <span class="price-type">按小时</span>
            </div>
            <div class="price-value">
              <span class="currency">¥</span>
              <span class="amount">{{ player.pricePerHour || 0 }}</span>
              <span class="unit">/小时</span>
            </div>
            <div class="price-desc">灵活下单，随时结束</div>
          </div>
          
          <div class="price-card" @click="selectPriceType('game')">
            <div class="price-header">
              <span class="price-type-icon">🎯</span>
              <span class="price-type">按对局</span>
            </div>
            <div class="price-value">
              <span class="currency">¥</span>
              <span class="amount">{{ player.pricePerGame || 0 }}</span>
              <span class="unit">/局</span>
            </div>
            <div class="price-desc">一局一付，轻松便捷</div>
          </div>
        </div>
      </div>
      
      <div class="service-section card">
        <div class="section-title">
          <span class="title-icon">⭐</span>
          <span class="title-text">服务保障</span>
        </div>
        <div class="service-list">
          <div class="service-item">
            <span class="service-icon">✅</span>
            <span class="service-text">准时上线</span>
          </div>
          <div class="service-item">
            <span class="service-icon">✅</span>
            <span class="service-text">素质服务</span>
          </div>
          <div class="service-item">
            <span class="service-icon">✅</span>
            <span class="service-text">技术过硬</span>
          </div>
          <div class="service-item">
            <span class="service-icon">✅</span>
            <span class="service-text">售后保障</span>
          </div>
        </div>
      </div>
      
      <div class="evaluate-section card">
        <div class="section-title">
          <span class="title-icon">💬</span>
          <span class="title-text">用户评价</span>
        </div>
        <div class="evaluate-list">
          <div class="evaluate-item">
            <div class="evaluate-header">
              <div class="evaluate-avatar">
                <img src="https://trae-api-cn.mchost.guru/api/ide/v1/text_to_image?prompt=user%20avatar%20portrait%20simple%20cartoon%20style&image_size=square" alt="用户头像" />
              </div>
              <div class="evaluate-info">
                <div class="evaluate-name">游戏玩家***</div>
                <div class="evaluate-time">2024-01-15</div>
              </div>
              <div class="evaluate-stars">⭐⭐⭐⭐⭐</div>
            </div>
            <div class="evaluate-content">
              陪玩小姐姐技术非常好，带我连赢了好几局，声音也很好听，下次还会来！
            </div>
          </div>
          
          <div class="evaluate-item">
            <div class="evaluate-header">
              <div class="evaluate-avatar">
                <img src="https://trae-api-cn.mchost.guru/api/ide/v1/text_to_image?prompt=another%20user%20avatar%20portrait%20simple%20cartoon%20style&image_size=square" alt="用户头像" />
              </div>
              <div class="evaluate-info">
                <div class="evaluate-name">上分达人***</div>
                <div class="evaluate-time">2024-01-10</div>
              </div>
              <div class="evaluate-stars">⭐⭐⭐⭐⭐</div>
            </div>
            <div class="evaluate-content">
              实力强劲，意识到位，全程沟通顺畅，非常愉快的一次体验！
            </div>
          </div>
        </div>
      </div>
    </div>
    
    <div class="bottom-bar">
      <div class="price-info">
        <div class="current-price">
          <span class="price-label">起</span>
          <span class="price-currency">¥</span>
          <span class="price-amount">{{ (player && player.pricePerHour) || 0 }}</span>
        </div>
        <div class="price-desc">
          {{ selectedPriceType === 'hour' ? '按小时收费' : '按对局收费' }}
        </div>
      </div>
      <button class="order-btn gradient-button" @click="goToOrder">
        立即预约
      </button>
    </div>
    
    <div class="loading-state" v-if="loading">
      <div class="loading-spinner">⏳</div>
      <div class="loading-text">加载中...</div>
    </div>
  </div>
</template>

<script setup>
import { ref, onMounted, computed } from 'vue'
import { useRouter, useRoute } from 'vue-router'
import { useUserStore, useOrderStore } from '@/stores'
import api from '@/api'
import { players } from '@/mock/data'

const router = useRouter()
const route = useRoute()
const userStore = useUserStore()
const orderStore = useOrderStore()

const defaultPlayer = {
  id: 0,
  avatar: 'https://trae-api-cn.mchost.guru/api/ide/v1/text_to_image?prompt=default%20user%20avatar%20portrait%20simple%20design&image_size=square',
  nickname: '加载中...',
  age: 0,
  gender: 'unknown',
  gameName: '游戏',
  rank: '段位',
  tags: [],
  pricePerHour: 0,
  pricePerGame: 0,
  introduction: '数据加载中...',
  orderRate: 0,
  goodRate: 0,
  totalOrders: 0
}

const player = ref({ ...defaultPlayer })
const loading = ref(false)
const selectedPriceType = ref('hour')

const playerData = computed(() => {
  return player.value || defaultPlayer
})

const safePlayer = computed(() => {
  const p = player.value || defaultPlayer
  return {
    ...p,
    tags: p.tags || [],
    avatar: p.avatar || defaultPlayer.avatar,
    nickname: p.nickname || defaultPlayer.nickname,
    age: p.age || 0,
    gender: p.gender || 'unknown',
    gameName: p.gameName || defaultPlayer.gameName,
    rank: p.rank || defaultPlayer.rank,
    pricePerHour: p.pricePerHour || 0,
    pricePerGame: p.pricePerGame || 0,
    introduction: p.introduction || defaultPlayer.introduction,
    orderRate: p.orderRate || 0,
    goodRate: p.goodRate || 0,
    totalOrders: p.totalOrders || 0
  }
})

const isFavorite = computed(() => {
  return player.value && player.value.id ? orderStore.isFavorite(player.value.id) : false
})

const loadPlayerFromMock = () => {
  const playerId = route.params.id
  if (!playerId) {
    return
  }
  const id = parseInt(playerId)
  const foundPlayer = players.find(p => p.id === id)
  if (foundPlayer) {
    player.value = { ...foundPlayer }
  }
}

onMounted(() => {
  userStore.initUser()
  orderStore.initOrders()
  
  if (route.query.priceType) {
    selectedPriceType.value = route.query.priceType
  }
  
  loadPlayerFromMock()
  
  loadPlayerDetail()
})

const loadPlayerDetail = async () => {
  const playerId = route.params.id
  if (!playerId) {
    return
  }
  
  loading.value = true
  
  try {
    const res = await api.getPlayerById(playerId)
    if (res.code === 200 && res.data) {
      player.value = { ...res.data }
    }
  } catch (error) {
    console.error('加载陪玩详情失败:', error)
  } finally {
    loading.value = false
  }
}

const goBack = () => {
  router.back()
}

const toggleFavorite = () => {
  if (player.value && player.value.id) {
    orderStore.toggleFavorite(player.value)
  }
}

const selectPriceType = (type) => {
  selectedPriceType.value = type
}

const goToOrder = () => {
  if (player.value && player.value.id) {
    router.push({
      path: `/order/${player.value.id}`,
      query: { priceType: selectedPriceType.value }
    })
  } else {
    alert('数据加载中，请稍候重试')
  }
}
</script>

<style scoped>
.detail-page {
  min-height: 100vh;
  display: flex;
  flex-direction: column;
  padding-bottom: 80px;
  background: linear-gradient(135deg, #0f0c29 0%, #302b63 50%, #24243e 100%);
}

.detail-header {
  display: flex;
  align-items: center;
  justify-content: space-between;
  padding: 16px;
  background: linear-gradient(180deg, rgba(0,0,0,0.4) 0%, transparent 100%);
  position: sticky;
  top: 0;
  z-index: 10;
}

.header-left, .header-right {
  width: 40px;
  height: 40px;
  display: flex;
  align-items: center;
  justify-content: center;
  cursor: pointer;
}

.back-icon, .favorite-icon {
  font-size: 24px;
  color: #fff;
}

.header-title {
  font-size: 18px;
  font-weight: 600;
}

.scroll-container {
  flex: 1;
  overflow-y: auto;
  padding: 16px;
}

.profile-section {
  padding: 20px;
  margin-bottom: 16px;
}

.profile-top {
  display: flex;
  gap: 16px;
  margin-bottom: 20px;
}

.profile-avatar {
  position: relative;
  width: 100px;
  height: 100px;
  border-radius: 16px;
  overflow: hidden;
  flex-shrink: 0;
}

.profile-avatar img {
  width: 100%;
  height: 100%;
  object-fit: cover;
}

.profile-gender {
  position: absolute;
  bottom: 4px;
  right: 4px;
  width: 28px;
  height: 28px;
  border-radius: 50%;
  display: flex;
  align-items: center;
  justify-content: center;
  font-size: 14px;
  color: #fff;
}

.profile-gender.male {
  background: #4facfe;
}

.profile-gender.female {
  background: #f093fb;
}

.profile-info {
  flex: 1;
  display: flex;
  flex-direction: column;
  justify-content: center;
  gap: 8px;
}

.profile-name {
  display: flex;
  align-items: center;
  gap: 8px;
}

.name-text {
  font-size: 20px;
  font-weight: 700;
}

.age-badge {
  font-size: 12px;
  background: rgba(255, 255, 255, 0.1);
  padding: 2px 8px;
  border-radius: 10px;
  color: rgba(255, 255, 255, 0.7);
}

.profile-game {
  display: flex;
  align-items: center;
  gap: 6px;
}

.game-icon {
  font-size: 16px;
}

.game-name {
  font-size: 14px;
  color: rgba(255, 255, 255, 0.7);
}

.rank-badge {
  font-size: 12px;
  background: rgba(102, 126, 234, 0.2);
  color: #667eea;
  padding: 2px 10px;
  border-radius: 10px;
  border: 1px solid rgba(102, 126, 234, 0.3);
}

.profile-tags {
  display: flex;
  gap: 6px;
  flex-wrap: wrap;
}

.profile-stats {
  display: flex;
  align-items: center;
  justify-content: space-around;
  padding-top: 16px;
  border-top: 1px solid rgba(255, 255, 255, 0.1);
}

.stat-item {
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: 4px;
}

.stat-value {
  font-size: 22px;
  font-weight: 700;
  background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
  -webkit-background-clip: text;
  -webkit-text-fill-color: transparent;
  background-clip: text;
}

.stat-label {
  font-size: 12px;
  color: rgba(255, 255, 255, 0.5);
}

.stat-divider {
  width: 1px;
  height: 40px;
  background: rgba(255, 255, 255, 0.1);
}

.intro-section, .price-section, .service-section, .evaluate-section {
  padding: 16px;
  margin-bottom: 16px;
}

.section-title {
  display: flex;
  align-items: center;
  gap: 8px;
  margin-bottom: 12px;
}

.title-icon {
  font-size: 18px;
}

.title-text {
  font-size: 16px;
  font-weight: 600;
}

.intro-content {
  font-size: 14px;
  line-height: 1.8;
  color: rgba(255, 255, 255, 0.8);
}

.price-options {
  display: flex;
  gap: 12px;
}

.price-card {
  flex: 1;
  padding: 16px;
  background: rgba(255, 255, 255, 0.03);
  border-radius: 12px;
  border: 1px solid rgba(255, 255, 255, 0.1);
  cursor: pointer;
  transition: all 0.2s;
}

.price-card:active {
  transform: scale(0.98);
}

.price-header {
  display: flex;
  align-items: center;
  gap: 6px;
  margin-bottom: 12px;
}

.price-type-icon {
  font-size: 16px;
}

.price-type {
  font-size: 14px;
  color: rgba(255, 255, 255, 0.7);
}

.price-value {
  display: flex;
  align-items: baseline;
  gap: 2px;
  margin-bottom: 6px;
}

.currency {
  font-size: 14px;
  color: rgba(255, 255, 255, 0.7);
}

.amount {
  font-size: 28px;
  font-weight: 700;
  background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
  -webkit-background-clip: text;
  -webkit-text-fill-color: transparent;
  background-clip: text;
}

.unit {
  font-size: 12px;
  color: rgba(255, 255, 255, 0.5);
}

.price-desc {
  font-size: 12px;
  color: rgba(255, 255, 255, 0.4);
}

.service-list {
  display: grid;
  grid-template-columns: repeat(2, 1fr);
  gap: 12px;
}

.service-item {
  display: flex;
  align-items: center;
  gap: 8px;
  padding: 10px;
  background: rgba(255, 255, 255, 0.03);
  border-radius: 8px;
}

.service-icon {
  font-size: 16px;
}

.service-text {
  font-size: 14px;
  color: rgba(255, 255, 255, 0.7);
}

.evaluate-list {
  display: flex;
  flex-direction: column;
  gap: 16px;
}

.evaluate-item {
  padding: 12px;
  background: rgba(255, 255, 255, 0.03);
  border-radius: 12px;
}

.evaluate-header {
  display: flex;
  align-items: center;
  gap: 10px;
  margin-bottom: 10px;
}

.evaluate-avatar {
  width: 36px;
  height: 36px;
  border-radius: 50%;
  overflow: hidden;
  flex-shrink: 0;
}

.evaluate-avatar img {
  width: 100%;
  height: 100%;
  object-fit: cover;
}

.evaluate-info {
  flex: 1;
  display: flex;
  flex-direction: column;
  gap: 2px;
}

.evaluate-name {
  font-size: 14px;
  font-weight: 500;
}

.evaluate-time {
  font-size: 12px;
  color: rgba(255, 255, 255, 0.4);
}

.evaluate-stars {
  font-size: 14px;
}

.evaluate-content {
  font-size: 13px;
  line-height: 1.6;
  color: rgba(255, 255, 255, 0.7);
}

.bottom-bar {
  position: fixed;
  bottom: 0;
  left: 0;
  right: 0;
  display: flex;
  align-items: center;
  justify-content: space-between;
  padding: 12px 16px;
  padding-bottom: calc(12px + env(safe-area-inset-bottom));
  background: rgba(15, 12, 41, 0.95);
  backdrop-filter: blur(10px);
  border-top: 1px solid rgba(255, 255, 255, 0.1);
  z-index: 100;
}

.price-info {
  display: flex;
  flex-direction: column;
  gap: 2px;
}

.current-price {
  display: flex;
  align-items: baseline;
  gap: 2px;
}

.price-label {
  font-size: 12px;
  color: rgba(255, 255, 255, 0.5);
  margin-right: 4px;
}

.price-currency {
  font-size: 14px;
  color: #667eea;
}

.price-amount {
  font-size: 24px;
  font-weight: 700;
  background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
  -webkit-background-clip: text;
  -webkit-text-fill-color: transparent;
  background-clip: text;
}

.price-desc {
  font-size: 12px;
  color: rgba(255, 255, 255, 0.5);
}

.order-btn {
  padding: 14px 40px;
  font-size: 16px;
  font-weight: 600;
}

.loading-state {
  position: fixed;
  top: 0;
  left: 0;
  right: 0;
  bottom: 0;
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  gap: 12px;
}

.loading-spinner {
  font-size: 32px;
}

.loading-text {
  color: rgba(255, 255, 255, 0.5);
  font-size: 14px;
}
</style>
