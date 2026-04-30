<template>
  <div class="home-page">
    <div class="home-header">
      <div class="search-bar" @click="goToList">
        <span class="search-icon">🔍</span>
        <span class="search-placeholder">搜索游戏或陪玩</span>
      </div>
      <div class="profile-icon" @click="goToProfile">
        <span>👤</span>
      </div>
    </div>
    
    <div class="scroll-container">
      <div class="section">
        <div class="section-header">
          <h3 class="section-title">游戏分类</h3>
          <span class="more" @click="goToList">查看全部 →</span>
        </div>
        <div class="game-categories" ref="categoriesRef">
          <div 
            class="category-item" 
            v-for="category in gameCategories" 
            :key="category.id"
            @click="selectGame(category)"
          >
            <div class="category-icon" :style="{ background: category.color + '20', borderColor: category.color + '40' }">
              {{ category.icon }}
            </div>
            <span class="category-name">{{ category.name }}</span>
          </div>
        </div>
      </div>
      
      <div class="section" v-if="hotPlayers.length > 0">
        <div class="section-header">
          <h3 class="section-title">🔥 热门陪玩</h3>
        </div>
        <div class="hot-players" ref="hotRef">
          <div 
            class="hot-player-card card" 
            v-for="player in hotPlayers" 
            :key="player.id"
            @click="goToDetail(player.id)"
          >
            <div class="hot-avatar">
              <img :src="player.avatar" :alt="player.nickname" />
              <div class="hot-badge">热门</div>
            </div>
            <div class="hot-info">
              <div class="hot-name">
                {{ player.nickname }}
                <span class="hot-rank">{{ player.rank }}</span>
              </div>
              <div class="hot-tags">
                <span class="tag" v-for="tag in (player.tags || []).slice(0, 2)" :key="tag">{{ tag }}</span>
              </div>
              <div class="hot-price">
                <span class="price-value">¥{{ player.pricePerHour }}</span>
                <span class="price-unit">/小时</span>
              </div>
            </div>
          </div>
        </div>
      </div>
      
      <div class="section">
        <div class="section-header">
          <h3 class="section-title">推荐陪玩</h3>
          <span class="more" @click="goToList">更多 →</span>
        </div>
        <div class="player-list">
          <div 
            class="player-card card" 
            v-for="player in recommendedPlayers" 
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
                  <span class="stat-item">接单率 {{ player.orderRate }}%</span>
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
        
        <div class="load-more" v-if="loading">
          <span class="loading-text">加载中...</span>
        </div>
      </div>
    </div>
    
    <div class="bottom-nav">
      <div class="nav-item active" @click="goToHome">
        <span class="nav-icon">🏠</span>
        <span class="nav-text">首页</span>
      </div>
      <div class="nav-item" @click="goToList">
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
import { ref, onMounted } from 'vue'
import { useRouter } from 'vue-router'
import { useUserStore } from '@/stores'
import api from '@/api'

const router = useRouter()
const userStore = useUserStore()

const gameCategories = ref([])
const hotPlayers = ref([])
const recommendedPlayers = ref([])
const loading = ref(false)

onMounted(() => {
  userStore.initUser()
  loadData()
})

const loadData = async () => {
  loading.value = true
  try {
    const [gameRes, hotRes, recRes] = await Promise.all([
      api.getGameCategories(),
      api.getHotPlayers(),
      api.getRecommendedPlayers()
    ])
    
    if (gameRes.code === 200) {
      gameCategories.value = gameRes.data
    }
    if (hotRes.code === 200) {
      hotPlayers.value = hotRes.data
    }
    if (recRes.code === 200) {
      recommendedPlayers.value = recRes.data
    }
  } catch (error) {
    console.error('加载数据失败:', error)
  } finally {
    loading.value = false
  }
}

const goToHome = () => {
  router.push('/home')
}

const goToList = () => {
  router.push('/list')
}

const goToProfile = () => {
  router.push('/profile')
}

const goToDetail = (id) => {
  router.push(`/detail/${id}`)
}

const selectGame = (category) => {
  router.push({
    path: '/list',
    query: { gameId: category.id }
  })
}
</script>

<style scoped>
.home-page {
  min-height: 100vh;
  display: flex;
  flex-direction: column;
  padding-bottom: 70px;
}

.home-header {
  display: flex;
  align-items: center;
  gap: 12px;
  padding: 16px;
  background: linear-gradient(180deg, rgba(0,0,0,0.3) 0%, transparent 100%);
  position: sticky;
  top: 0;
  z-index: 10;
}

.search-bar {
  flex: 1;
  display: flex;
  align-items: center;
  gap: 10px;
  background: rgba(255, 255, 255, 0.1);
  border-radius: 20px;
  padding: 12px 16px;
  border: 1px solid rgba(255, 255, 255, 0.1);
  cursor: pointer;
}

.search-icon {
  font-size: 16px;
  opacity: 0.7;
}

.search-placeholder {
  color: rgba(255, 255, 255, 0.5);
  font-size: 14px;
}

.profile-icon {
  width: 44px;
  height: 44px;
  background: rgba(255, 255, 255, 0.1);
  border-radius: 50%;
  display: flex;
  align-items: center;
  justify-content: center;
  font-size: 20px;
  cursor: pointer;
}

.scroll-container {
  flex: 1;
  overflow-y: auto;
}

.section {
  padding: 16px;
}

.section-header {
  display: flex;
  align-items: center;
  justify-content: space-between;
  margin-bottom: 16px;
}

.section-title {
  font-size: 18px;
  font-weight: 600;
}

.more {
  color: rgba(255, 255, 255, 0.5);
  font-size: 13px;
  cursor: pointer;
}

.game-categories {
  display: flex;
  gap: 16px;
  overflow-x: auto;
  padding-bottom: 8px;
  scroll-snap-type: x mandatory;
  -webkit-overflow-scrolling: touch;
}

.category-item {
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: 8px;
  flex-shrink: 0;
  scroll-snap-align: start;
  cursor: pointer;
}

.category-icon {
  width: 60px;
  height: 60px;
  border-radius: 16px;
  display: flex;
  align-items: center;
  justify-content: center;
  font-size: 28px;
  background: rgba(255, 255, 255, 0.1);
  border: 1px solid rgba(255, 255, 255, 0.1);
  transition: transform 0.2s;
}

.category-item:active .category-icon {
  transform: scale(0.95);
}

.category-name {
  font-size: 12px;
  color: rgba(255, 255, 255, 0.8);
  white-space: nowrap;
}

.hot-players {
  display: flex;
  gap: 12px;
  overflow-x: auto;
  padding-bottom: 8px;
  -webkit-overflow-scrolling: touch;
}

.hot-player-card {
  flex-shrink: 0;
  width: 160px;
  padding: 12px;
  cursor: pointer;
  transition: transform 0.2s;
}

.hot-player-card:active {
  transform: scale(0.98);
}

.hot-avatar {
  position: relative;
  width: 100%;
  height: 120px;
  border-radius: 12px;
  overflow: hidden;
  margin-bottom: 12px;
}

.hot-avatar img {
  width: 100%;
  height: 100%;
  object-fit: cover;
}

.hot-badge {
  position: absolute;
  top: 8px;
  left: 8px;
  background: linear-gradient(135deg, #ff6b6b 0%, #feca57 100%);
  color: #fff;
  font-size: 10px;
  padding: 4px 8px;
  border-radius: 10px;
  font-weight: 600;
}

.hot-info {
  display: flex;
  flex-direction: column;
  gap: 8px;
}

.hot-name {
  font-size: 14px;
  font-weight: 600;
  display: flex;
  align-items: center;
  gap: 6px;
}

.hot-rank {
  font-size: 10px;
  color: rgba(255, 255, 255, 0.6);
  background: rgba(102, 126, 234, 0.2);
  padding: 2px 6px;
  border-radius: 4px;
}

.hot-tags {
  display: flex;
  gap: 4px;
  flex-wrap: wrap;
}

.hot-price {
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

.load-more {
  text-align: center;
  padding: 20px;
}

.loading-text {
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
