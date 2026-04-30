<template>
  <div class="order-page">
    <div class="order-header">
      <div class="header-left" @click="goBack">
        <span class="back-icon">←</span>
      </div>
      <div class="header-title">预约下单</div>
      <div class="header-right"></div>
    </div>
    
    <div class="scroll-container">
      <div class="player-info card">
        <div class="player-card-content">
          <div class="player-avatar">
            <img :src="player.avatar || defaultPlayer.avatar" :alt="player.nickname || '陪玩'" />
          </div>
          <div class="player-details">
            <div class="player-name-row">
              <span class="player-name">{{ player.nickname || '加载中...' }}</span>
              <span class="player-game">{{ player.gameName || '游戏' }}</span>
            </div>
            <div class="player-rank-row">
              <span class="rank-text">{{ player.rank || '段位' }}</span>
            </div>
            <div class="player-tags-row">
              <span class="tag" v-for="(tag, index) in (player.tags || []).slice(0, 3)" :key="index">{{ tag }}</span>
            </div>
          </div>
        </div>
      </div>
      
      <div class="service-type card">
        <div class="section-title">服务类型</div>
        <div class="type-options">
          <div 
            class="type-option" 
            :class="{ active: selectedType === 'hour' }"
            @click="selectServiceType('hour')"
          >
            <div class="type-icon">⏰</div>
            <div class="type-info">
              <div class="type-name">按小时</div>
              <div class="type-price">¥{{ player.pricePerHour || 0 }}/小时</div>
            </div>
            <div class="type-check" v-if="selectedType === 'hour'">✓</div>
          </div>
          
          <div 
            class="type-option" 
            :class="{ active: selectedType === 'game' }"
            @click="selectServiceType('game')"
          >
            <div class="type-icon">🎯</div>
            <div class="type-info">
              <div class="type-name">按对局</div>
              <div class="type-price">¥{{ player.pricePerGame || 0 }}/局</div>
            </div>
            <div class="type-check" v-if="selectedType === 'game'">✓</div>
          </div>
        </div>
      </div>
      
      <div class="service-duration card" v-if="selectedType === 'hour'">
        <div class="section-title">选择时长</div>
        <div class="duration-options">
          <div 
            class="duration-option" 
            :class="{ active: selectedHours === 1 }"
            @click="selectedHours = 1"
          >
            <div class="duration-num">1</div>
            <div class="duration-unit">小时</div>
          </div>
          <div 
            class="duration-option" 
            :class="{ active: selectedHours === 2 }"
            @click="selectedHours = 2"
          >
            <div class="duration-num">2</div>
            <div class="duration-unit">小时</div>
          </div>
          <div 
            class="duration-option" 
            :class="{ active: selectedHours === 3 }"
            @click="selectedHours = 3"
          >
            <div class="duration-num">3</div>
            <div class="duration-unit">小时</div>
          </div>
          <div 
            class="duration-option" 
            :class="{ active: selectedHours === 5 }"
            @click="selectedHours = 5"
          >
            <div class="duration-num">5</div>
            <div class="duration-unit">小时</div>
          </div>
        </div>
        <div class="custom-duration">
          <span class="custom-label">自定义时长:</span>
          <div class="custom-selector">
            <button class="selector-btn" @click="decreaseHours">−</button>
            <span class="selector-value">{{ selectedHours }}</span>
            <button class="selector-btn" @click="increaseHours">+</button>
          </div>
          <span class="custom-unit">小时</span>
        </div>
      </div>
      
      <div class="service-games card" v-if="selectedType === 'game'">
        <div class="section-title">选择对局数</div>
        <div class="games-options">
          <div 
            class="games-option" 
            :class="{ active: selectedGames === 1 }"
            @click="selectedGames = 1"
          >
            <div class="games-num">1</div>
            <div class="games-unit">局</div>
          </div>
          <div 
            class="games-option" 
            :class="{ active: selectedGames === 3 }"
            @click="selectedGames = 3"
          >
            <div class="games-num">3</div>
            <div class="games-unit">局</div>
          </div>
          <div 
            class="games-option" 
            :class="{ active: selectedGames === 5 }"
            @click="selectedGames = 5"
          >
            <div class="games-num">5</div>
            <div class="games-unit">局</div>
          </div>
          <div 
            class="games-option" 
            :class="{ active: selectedGames === 10 }"
            @click="selectedGames = 10"
          >
            <div class="games-num">10</div>
            <div class="games-unit">局</div>
          </div>
        </div>
        <div class="custom-games">
          <span class="custom-label">自定义局数:</span>
          <div class="custom-selector">
            <button class="selector-btn" @click="decreaseGames">−</button>
            <span class="selector-value">{{ selectedGames }}</span>
            <button class="selector-btn" @click="increaseGames">+</button>
          </div>
          <span class="custom-unit">局</span>
        </div>
      </div>
      
      <div class="service-remark card">
        <div class="section-title">备注（选填）</div>
        <textarea 
          class="remark-input"
          v-model="remark"
          placeholder="请输入您的备注信息，如：偏好位置、游戏时间等..."
          maxlength="200"
        ></textarea>
        <div class="remark-count">{{ remark.length }}/200</div>
      </div>
      
      <div class="order-summary card">
        <div class="section-title">订单详情</div>
        <div class="summary-list">
          <div class="summary-item">
            <span class="summary-label">服务类型</span>
            <span class="summary-value">{{ selectedType === 'hour' ? '按小时' : '按对局' }}</span>
          </div>
          <div class="summary-item">
            <span class="summary-label">服务时长</span>
            <span class="summary-value">
              {{ selectedType === 'hour' ? `${selectedHours}小时` : `${selectedGames}局` }}
            </span>
          </div>
          <div class="summary-item">
            <span class="summary-label">单价</span>
            <span class="summary-value">
              ¥{{ selectedType === 'hour' ? (player.pricePerHour || 0) : (player.pricePerGame || 0) }}
              {{ selectedType === 'hour' ? '/小时' : '/局' }}
            </span>
          </div>
          <div class="summary-divider"></div>
          <div class="summary-total">
            <span class="total-label">应付金额</span>
            <span class="total-value">
              <span class="total-currency">¥</span>
              <span class="total-amount">{{ totalPrice || 0 }}</span>
            </span>
          </div>
        </div>
      </div>
      
      <div class="agreement">
        <div class="agreement-check" :class="{ checked: agreed }" @click="agreed = !agreed">
          <span v-if="agreed">✓</span>
        </div>
        <span class="agreement-text">
          我已阅读并同意 
          <span class="agreement-link">用户服务协议</span>
        </span>
      </div>
    </div>
    
    <div class="bottom-bar">
      <div class="price-display">
        <span class="price-label">应付:</span>
        <span class="price-currency">¥</span>
        <span class="price-amount">{{ totalPrice || 0 }}</span>
      </div>
      <button 
        class="submit-btn gradient-button" 
        :class="{ disabled: !agreed || isSubmitting }"
        @click="submitOrder"
        :disabled="!agreed || isSubmitting"
      >
        <span v-if="isSubmitting">提交中...</span>
        <span v-else>确认下单</span>
      </button>
    </div>
    
    <div class="loading-state" v-if="loading">
      <div class="loading-spinner">⏳</div>
      <div class="loading-text">加载中...</div>
    </div>
    
    <div class="success-modal" v-if="showSuccess">
      <div class="success-content">
        <div class="success-icon">🎉</div>
        <div class="success-title">下单成功!</div>
        <div class="success-desc">您的预约订单已提交成功</div>
        <div class="success-actions">
          <button class="success-btn success-btn-secondary" @click="goToProfile">查看订单</button>
          <button class="success-btn success-btn-primary" @click="goToHome">返回首页</button>
        </div>
      </div>
    </div>
  </div>
</template>

<script setup>
import { ref, reactive, computed, onMounted } from 'vue'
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
const isSubmitting = ref(false)
const showSuccess = ref(false)
const agreed = ref(false)

const selectedType = ref('hour')
const selectedHours = ref(2)
const selectedGames = ref(3)
const remark = ref('')

const safePlayer = computed(() => {
  const p = player.value || defaultPlayer
  return {
    ...p,
    tags: p.tags || [],
    avatar: p.avatar || defaultPlayer.avatar,
    nickname: p.nickname || defaultPlayer.nickname,
    gameName: p.gameName || defaultPlayer.gameName,
    rank: p.rank || defaultPlayer.rank,
    pricePerHour: p.pricePerHour || 0,
    pricePerGame: p.pricePerGame || 0
  }
})

const totalPrice = computed(() => {
  if (!player.value || !player.value.id) return 0
  const pricePerHour = safePlayer.value.pricePerHour
  const pricePerGame = safePlayer.value.pricePerGame
  if (selectedType.value === 'hour') {
    const result = pricePerHour * selectedHours.value
    return isNaN(result) ? 0 : result
  } else {
    const result = pricePerGame * selectedGames.value
    return isNaN(result) ? 0 : result
  }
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
  
  if (route.query.priceType === 'hour' || route.query.priceType === 'game') {
    selectedType.value = route.query.priceType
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

const goToHome = () => {
  router.push('/home')
}

const goToProfile = () => {
  router.push('/profile')
}

const selectServiceType = (type) => {
  selectedType.value = type
}

const increaseHours = () => {
  if (selectedHours.value < 24) {
    selectedHours.value++
  }
}

const decreaseHours = () => {
  if (selectedHours.value > 1) {
    selectedHours.value--
  }
}

const increaseGames = () => {
  if (selectedGames.value < 100) {
    selectedGames.value++
  }
}

const decreaseGames = () => {
  if (selectedGames.value > 1) {
    selectedGames.value--
  }
}

const submitOrder = async () => {
  if (!agreed.value) {
    alert('请先阅读并同意用户服务协议')
    return
  }
  
  if (!player.value || !player.value.id) {
    alert('数据加载中，请稍候重试')
    return
  }
  
  isSubmitting.value = true
  
  try {
    const orderData = {
      playerId: safePlayer.value.id,
      playerName: safePlayer.value.nickname,
      playerAvatar: safePlayer.value.avatar,
      gameName: safePlayer.value.gameName,
      serviceType: selectedType.value,
      serviceAmount: selectedType.value === 'hour' ? selectedHours.value : selectedGames.value,
      unitPrice: selectedType.value === 'hour' ? safePlayer.value.pricePerHour : safePlayer.value.pricePerGame,
      totalPrice: totalPrice.value,
      remark: remark.value
    }
    
    const res = await api.createOrder(orderData)
    
    if (res.code === 200) {
      orderStore.addOrder(orderData)
      showSuccess.value = true
    } else {
      alert(res.message || '下单失败')
    }
  } catch (error) {
    console.error('下单失败:', error)
    alert('下单失败，请稍后重试')
  } finally {
    isSubmitting.value = false
  }
}
</script>

<style scoped>
.order-page {
  min-height: 100vh;
  display: flex;
  flex-direction: column;
  padding-bottom: 80px;
  background: linear-gradient(135deg, #0f0c29 0%, #302b63 50%, #24243e 100%);
}

.order-header {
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

.back-icon {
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

.player-info {
  padding: 16px;
  margin-bottom: 16px;
}

.player-card-content {
  display: flex;
  gap: 12px;
}

.player-avatar {
  width: 64px;
  height: 64px;
  border-radius: 12px;
  overflow: hidden;
  flex-shrink: 0;
}

.player-avatar img {
  width: 100%;
  height: 100%;
  object-fit: cover;
}

.player-details {
  flex: 1;
  display: flex;
  flex-direction: column;
  gap: 6px;
}

.player-name-row {
  display: flex;
  align-items: center;
  gap: 8px;
}

.player-name {
  font-size: 16px;
  font-weight: 600;
}

.player-game {
  font-size: 12px;
  background: rgba(255, 255, 255, 0.1);
  padding: 2px 8px;
  border-radius: 10px;
  color: rgba(255, 255, 255, 0.6);
}

.player-rank-row {
  display: flex;
  align-items: center;
}

.rank-text {
  font-size: 13px;
  color: #667eea;
}

.player-tags-row {
  display: flex;
  gap: 6px;
  flex-wrap: wrap;
}

.service-type, .service-duration, .service-games, .service-remark, .order-summary {
  padding: 16px;
  margin-bottom: 16px;
}

.section-title {
  font-size: 15px;
  font-weight: 600;
  margin-bottom: 12px;
}

.type-options {
  display: flex;
  gap: 12px;
}

.type-option {
  flex: 1;
  display: flex;
  align-items: center;
  gap: 10px;
  padding: 14px;
  background: rgba(255, 255, 255, 0.03);
  border-radius: 12px;
  border: 1px solid rgba(255, 255, 255, 0.1);
  cursor: pointer;
  transition: all 0.2s;
}

.type-option.active {
  border-color: rgba(102, 126, 234, 0.5);
  background: rgba(102, 126, 234, 0.1);
}

.type-icon {
  font-size: 28px;
}

.type-info {
  flex: 1;
  display: flex;
  flex-direction: column;
  gap: 4px;
}

.type-name {
  font-size: 14px;
  font-weight: 500;
}

.type-price {
  font-size: 13px;
  color: rgba(255, 255, 255, 0.6);
}

.type-check {
  width: 20px;
  height: 20px;
  border-radius: 50%;
  background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
  display: flex;
  align-items: center;
  justify-content: center;
  font-size: 12px;
  color: #fff;
}

.duration-options, .games-options {
  display: grid;
  grid-template-columns: repeat(4, 1fr);
  gap: 10px;
  margin-bottom: 16px;
}

.duration-option, .games-option {
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  gap: 4px;
  padding: 12px;
  background: rgba(255, 255, 255, 0.03);
  border-radius: 12px;
  border: 1px solid rgba(255, 255, 255, 0.1);
  cursor: pointer;
  transition: all 0.2s;
}

.duration-option.active, .games-option.active {
  border-color: rgba(102, 126, 234, 0.5);
  background: rgba(102, 126, 234, 0.1);
}

.duration-num, .games-num {
  font-size: 20px;
  font-weight: 700;
}

.duration-unit, .games-unit {
  font-size: 12px;
  color: rgba(255, 255, 255, 0.5);
}

.custom-duration, .custom-games {
  display: flex;
  align-items: center;
  gap: 12px;
  padding: 12px;
  background: rgba(255, 255, 255, 0.02);
  border-radius: 12px;
}

.custom-label {
  font-size: 14px;
  color: rgba(255, 255, 255, 0.7);
}

.custom-selector {
  display: flex;
  align-items: center;
  gap: 12px;
  background: rgba(255, 255, 255, 0.05);
  border-radius: 8px;
  padding: 4px;
}

.selector-btn {
  width: 32px;
  height: 32px;
  border-radius: 6px;
  background: rgba(255, 255, 255, 0.1);
  color: #fff;
  font-size: 18px;
  display: flex;
  align-items: center;
  justify-content: center;
}

.selector-btn:active {
  background: rgba(255, 255, 255, 0.2);
}

.selector-value {
  font-size: 18px;
  font-weight: 600;
  min-width: 30px;
  text-align: center;
}

.custom-unit {
  font-size: 14px;
  color: rgba(255, 255, 255, 0.5);
}

.remark-input {
  width: 100%;
  min-height: 100px;
  padding: 12px;
  background: rgba(255, 255, 255, 0.03);
  border-radius: 12px;
  border: 1px solid rgba(255, 255, 255, 0.1);
  color: #fff;
  font-size: 14px;
  line-height: 1.6;
  resize: none;
}

.remark-input::placeholder {
  color: rgba(255, 255, 255, 0.4);
}

.remark-count {
  text-align: right;
  font-size: 12px;
  color: rgba(255, 255, 255, 0.4);
  margin-top: 8px;
}

.summary-list {
  display: flex;
  flex-direction: column;
  gap: 12px;
}

.summary-item {
  display: flex;
  justify-content: space-between;
  align-items: center;
}

.summary-label {
  font-size: 14px;
  color: rgba(255, 255, 255, 0.6);
}

.summary-value {
  font-size: 14px;
  color: #fff;
}

.summary-divider {
  height: 1px;
  background: rgba(255, 255, 255, 0.1);
  margin: 4px 0;
}

.summary-total {
  display: flex;
  justify-content: space-between;
  align-items: center;
}

.total-label {
  font-size: 15px;
  font-weight: 500;
}

.total-value {
  display: flex;
  align-items: baseline;
  gap: 2px;
}

.total-currency {
  font-size: 16px;
  color: #667eea;
}

.total-amount {
  font-size: 24px;
  font-weight: 700;
  background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
  -webkit-background-clip: text;
  -webkit-text-fill-color: transparent;
  background-clip: text;
}

.agreement {
  display: flex;
  align-items: center;
  gap: 8px;
  margin-bottom: 16px;
  padding: 0 4px;
}

.agreement-check {
  width: 18px;
  height: 18px;
  border-radius: 4px;
  border: 1px solid rgba(255, 255, 255, 0.3);
  display: flex;
  align-items: center;
  justify-content: center;
  font-size: 12px;
  cursor: pointer;
}

.agreement-check.checked {
  background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
  border-color: transparent;
}

.agreement-text {
  font-size: 13px;
  color: rgba(255, 255, 255, 0.5);
}

.agreement-link {
  color: #667eea;
  cursor: pointer;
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

.price-display {
  display: flex;
  align-items: baseline;
  gap: 4px;
}

.price-label {
  font-size: 14px;
  color: rgba(255, 255, 255, 0.6);
}

.price-currency {
  font-size: 16px;
  color: #667eea;
}

.price-amount {
  font-size: 28px;
  font-weight: 700;
  background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
  -webkit-background-clip: text;
  -webkit-text-fill-color: transparent;
  background-clip: text;
}

.submit-btn {
  padding: 14px 40px;
  font-size: 16px;
  font-weight: 600;
}

.submit-btn.disabled {
  opacity: 0.5;
  cursor: not-allowed;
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

.success-modal {
  position: fixed;
  top: 0;
  left: 0;
  right: 0;
  bottom: 0;
  background: rgba(0, 0, 0, 0.7);
  display: flex;
  align-items: center;
  justify-content: center;
  z-index: 1000;
}

.success-content {
  width: 80%;
  max-width: 320px;
  background: linear-gradient(135deg, #1a1635 0%, #2a244a 100%);
  border-radius: 20px;
  padding: 32px 24px;
  text-align: center;
  border: 1px solid rgba(255, 255, 255, 0.1);
}

.success-icon {
  font-size: 64px;
  margin-bottom: 16px;
}

.success-title {
  font-size: 22px;
  font-weight: 700;
  margin-bottom: 8px;
}

.success-desc {
  font-size: 14px;
  color: rgba(255, 255, 255, 0.6);
  margin-bottom: 24px;
}

.success-actions {
  display: flex;
  gap: 12px;
}

.success-btn {
  flex: 1;
  padding: 12px;
  border-radius: 12px;
  font-size: 14px;
  font-weight: 500;
}

.success-btn-secondary {
  background: rgba(255, 255, 255, 0.1);
  color: #fff;
}

.success-btn-primary {
  background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
  color: #fff;
}
</style>
