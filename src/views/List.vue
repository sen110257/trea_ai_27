<template>
  <div class="list-page">
    <div class="list-header">
      <div class="header-left" @click="goBack">
        <span class="back-icon">←</span>
      </div>
      <div class="header-title">陪玩列表</div>
      <div class="header-right"></div>
    </div>
    
    <div class="filter-bar">
      <div class="filter-section">
        <div class="filter-label">游戏:</div>
        <div class="filter-options">
          <div 
            class="filter-option" 
            :class="{ active: filters.gameId === 0 }"
            @click="filters.gameId = 0; loadPlayers(true)"
          >
            全部
          </div>
          <div 
            class="filter-option" 
            v-for="game in (gameCategories || []).slice(0, 5)" 
            :key="game.id"
            :class="{ active: filters.gameId === game.id }"
            @click="filters.gameId = game.id; loadPlayers(true)"
          >
            {{ game.name }}
          </div>
        </div>
      </div>
      
      <div class="filter-section">
        <div class="filter-label">价格:</div>
        <div class="filter-options">
          <div 
            class="filter-option" 
            :class="{ active: filters.minPrice === 0 && filters.maxPrice === 0 }"
            @click="filters.minPrice = 0; filters.maxPrice = 0; loadPlayers(true)"
          >
            全部
          </div>
          <div 
            class="filter-option" 
            :class="{ active: filters.minPrice === 0 && filters.maxPrice === 50 }"
            @click="filters.minPrice = 0; filters.maxPrice = 50; loadPlayers(true)"
          >
            50以下
          </div>
          <div 
            class="filter-option" 
            :class="{ active: filters.minPrice === 50 && filters.maxPrice === 100 }"
            @click="filters.minPrice = 50; filters.maxPrice = 100; loadPlayers(true)"
          >
            50-100
          </div>
          <div 
            class="filter-option" 
            :class="{ active: filters.minPrice === 100 && filters.maxPrice === 0 }"
            @click="filters.minPrice = 100; filters.maxPrice = 0; loadPlayers(true)"
          >
            100+
          </div>
        </div>
      </div>
      
      <div class="filter-section">
        <div class="filter-label">排序:</div>
        <div class="filter-options">
          <div 
            class="filter-option" 
            :class="{ active: filters.sort === 'default' }"
            @click="filters.sort = 'default'; loadPlayers(true)"
          >
            默认
          </div>
          <div 
            class="filter-option" 
            :class="{ active: filters.sort === 'popular' }"
            @click="filters.sort = 'popular'; loadPlayers(true)"
          >
            人气
          </div>
          <div 
            class="filter-option" 
            :class="{ active: filters.sort === 'price-asc' }"
            @click="filters.sort = 'price-asc'; loadPlayers(true)"
          >
            价格↑
          </div>
          <div 
            class="filter-option" 
            :class="{ active: filters.sort === 'price-desc' }"
            @click="filters.sort = 'price-desc'; loadPlayers(true)"
          >
            价格↓
          </div>
        </div>
      </div>
    </div>
    
    <div class="player-container">
      <div class="player-list">
        <div 
          class="player-card card" 
          v-for="player in players" 
          :key="player.id"
          @click="goToDetail(player.id)"
        >
          <div class="player-left">
            <div class="player-avatar">
              <img :src="player.avatar" :alt="player.nickname" />
              <div class="player-gender" :class="player.gender">
                {{ player.gender === 'male' ? '♂' : '♀' }}
              </div>
            </div>
          </div>
          <div class="player-right">
            <div class="player-top">
              <span class="player-name">{{ player.nickname }}</span>
              <span class="player-game">{{ player.gameName }}</span>
            </div>
            <div class="player-rank">
              <span class="rank-label">段位:</span>
              <span class="rank-value">{{ player.rank }}</span>
            </div>
            <div class="player-tags">
              <span class="tag" v-for="tag in (player.tags || []).slice(0, 3)" :key="tag">{{ tag }}</span>
            </div>
            <div class="player-bottom">
              <div class="player-stats">
                <span class="stat-item">接单 {{ player.totalOrders }}次</span>
                <span class="stat-item">好评 {{ player.goodRate }}%</span>
              </div>
              <div class="player-price">
                <span class="price-value">¥{{ player.pricePerHour }}</span>
                <span class="price-unit">/小时</span>
              </div>
            </div>
          </div>
        </div>
      </div>
      
      <div class="load-status" v-if="loading">
        <span class="loading-spinner">⌛</span>
        <span class="loading-text">加载中...</span>
      </div>
      
      <div class="load-status" v-else-if="hasMore">
        <span class="loading-text" @click="loadMore">上拉加载更多</span>
      </div>
      
      <div class="load-status" v-else-if="players.length > 0">
        <span class="loading-text">没有更多了</span>
      </div>
      
      <div class="empty-state" v-else>
        <div class="empty-icon">😕</div>
        <div class="empty-text">暂无陪玩数据</div>
      </div>
    </div>
    
    <div class="bottom-nav">
      <div class="nav-item" @click="goToHome">
        <span class="nav-icon">🏠</span>
        <span class="nav-text">首页</span>
      </div>
      <div class="nav-item active">
        <span class="nav-icon">📋</span>
        <span class="nav-text">列表</span>
      </div>
      <div class="nav-item" @click="goToProfile">
        <span class="nav-icon">👤</span>
        <span class="nav-text">我的</span>
      </div>
    </div>
  </div>
</template>

<script setup>
import { ref, reactive, onMounted, watch } from 'vue'
import { useRouter, useRoute } from 'vue-router'
import { useUserStore } from '@/stores'
import api from '@/api'

const router = useRouter()
const route = useRoute()
const userStore = useUserStore()

const gameCategories = ref([])
const players = ref([])
const loading = ref(false)
const hasMore = ref(true)
const currentPage = ref(1)

const filters = reactive({
  gameId: 0,
  minPrice: 0,
  maxPrice: 0,
  sort: 'default'
})

onMounted(() => {
  userStore.initUser()
  if (route.query.gameId) {
    filters.gameId = parseInt(route.query.gameId)
  }
  loadGameCategories()
  loadPlayers(true)
})

watch(() => route.query.gameId, (newGameId) => {
  if (newGameId) {
    filters.gameId = parseInt(newGameId)
    loadPlayers(true)
  }
})

const loadGameCategories = async () => {
  try {
    const res = await api.getGameCategories()
    if (res.code === 200) {
      gameCategories.value = res.data
    }
  } catch (error) {
    console.error('加载游戏分类失败:', error)
  }
}

const loadPlayers = async (reset = false) => {
  if (loading.value) return
  if (reset) {
    currentPage.value = 1
    players.value = []
    hasMore.value = true
  }
  if (!hasMore.value) return
  
  loading.value = true
  
  try {
    const params = {
      page: currentPage.value,
      pageSize: 10,
      sort: filters.sort
    }
    
    if (filters.gameId > 0) {
      params.gameId = filters.gameId
    }
    if (filters.minPrice > 0) {
      params.minPrice = filters.minPrice
    }
    if (filters.maxPrice > 0) {
      params.maxPrice = filters.maxPrice
    }
    
    const res = await api.getPlayers(params)
    
    if (res.code === 200) {
      players.value = [...players.value, ...res.data.list]
      hasMore.value = res.data.hasMore
      currentPage.value++
    }
  } catch (error) {
    console.error('加载陪玩列表失败:', error)
  } finally {
    loading.value = false
  }
}

const loadMore = () => {
  if (hasMore.value && !loading.value) {
    loadPlayers(false)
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

const goToDetail = (id) => {
  router.push(`/detail/${id}`)
}
</script>

<style scoped>
.list-page {
  min-height: 100vh;
  display: flex;
  flex-direction: column;
  padding-bottom: 70px;
}

.list-header {
  display: flex;
  align-items: center;
  justify-content: space-between;
  padding: 16px;
  background: linear-gradient(180deg, rgba(0,0,0,0.3) 0%, transparent 100%);
  position: sticky;
  top: 0;
  z-index: 10;
}

.header-left {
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

.header-right {
  width: 40px;
}

.filter-bar {
  padding: 12px 16px;
  background: rgba(255, 255, 255, 0.03);
  border-bottom: 1px solid rgba(255, 255, 255, 0.05);
}

.filter-section {
  margin-bottom: 12px;
}

.filter-section:last-child {
  margin-bottom: 0;
}

.filter-label {
  font-size: 13px;
  color: rgba(255, 255, 255, 0.6);
  margin-bottom: 8px;
}

.filter-options {
  display: flex;
  gap: 8px;
  flex-wrap: wrap;
}

.filter-option {
  padding: 6px 14px;
  background: rgba(255, 255, 255, 0.05);
  border-radius: 16px;
  font-size: 13px;
  color: rgba(255, 255, 255, 0.7);
  cursor: pointer;
  border: 1px solid transparent;
  transition: all 0.2s;
}

.filter-option.active {
  background: rgba(102, 126, 234, 0.2);
  color: #667eea;
  border-color: rgba(102, 126, 234, 0.4);
}

.player-container {
  flex: 1;
  overflow-y: auto;
  padding: 16px;
}

.player-list {
  display: flex;
  flex-direction: column;
  gap: 12px;
}

.player-card {
  display: flex;
  gap: 12px;
  padding: 12px;
  cursor: pointer;
  transition: transform 0.2s;
}

.player-card:active {
  transform: scale(0.99);
}

.player-left {
  flex-shrink: 0;
}

.player-avatar {
  position: relative;
  width: 80px;
  height: 80px;
  border-radius: 12px;
  overflow: hidden;
}

.player-avatar img {
  width: 100%;
  height: 100%;
  object-fit: cover;
}

.player-gender {
  position: absolute;
  bottom: 4px;
  right: 4px;
  width: 20px;
  height: 20px;
  border-radius: 50%;
  display: flex;
  align-items: center;
  justify-content: center;
  font-size: 12px;
  color: #fff;
}

.player-gender.male {
  background: #4facfe;
}

.player-gender.female {
  background: #f093fb;
}

.player-right {
  flex: 1;
  display: flex;
  flex-direction: column;
  justify-content: space-between;
}

.player-top {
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
  color: rgba(255, 255, 255, 0.5);
  background: rgba(255, 255, 255, 0.1);
  padding: 2px 8px;
  border-radius: 10px;
}

.player-rank {
  display: flex;
  align-items: center;
  gap: 6px;
  font-size: 13px;
  color: rgba(255, 255, 255, 0.7);
}

.rank-label {
  color: rgba(255, 255, 255, 0.5);
}

.rank-value {
  color: #667eea;
}

.player-tags {
  display: flex;
  gap: 6px;
  flex-wrap: wrap;
}

.player-bottom {
  display: flex;
  align-items: center;
  justify-content: space-between;
}

.player-stats {
  display: flex;
  gap: 12px;
  font-size: 12px;
  color: rgba(255, 255, 255, 0.5);
}

.player-price {
  display: flex;
  align-items: baseline;
}

.price-value {
  font-size: 18px;
  font-weight: 700;
  background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
  -webkit-background-clip: text;
  -webkit-text-fill-color: transparent;
  background-clip: text;
}

.price-unit {
  font-size: 12px;
  color: rgba(255, 255, 255, 0.5);
  margin-left: 2px;
}

.load-status {
  text-align: center;
  padding: 20px;
}

.loading-spinner {
  font-size: 20px;
  margin-right: 8px;
}

.loading-text {
  color: rgba(255, 255, 255, 0.5);
  font-size: 14px;
}

.empty-state {
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  padding: 60px 20px;
}

.empty-icon {
  font-size: 48px;
  margin-bottom: 12px;
}

.empty-text {
  color: rgba(255, 255, 255, 0.5);
  font-size: 14px;
}

.bottom-nav {
  position: fixed;
  bottom: 0;
  left: 0;
  right: 0;
  display: flex;
  background: rgba(15, 12, 41, 0.95);
  backdrop-filter: blur(10px);
  border-top: 1px solid rgba(255, 255, 255, 0.1);
  padding: 8px 0;
  padding-bottom: calc(8px + env(safe-area-inset-bottom));
  z-index: 100;
}

.nav-item {
  flex: 1;
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: 4px;
  cursor: pointer;
}

.nav-icon {
  font-size: 24px;
}

.nav-text {
  font-size: 12px;
  color: rgba(255, 255, 255, 0.5);
}

.nav-item.active .nav-text {
  color: #667eea;
}

.nav-item.active .nav-icon {
  filter: drop-shadow(0 0 8px rgba(102, 126, 234, 0.5));
}
</style>
