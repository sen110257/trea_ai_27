<template>
  <div class="profile-page">
    <div class="profile-header">
      <div class="header-bg">
        <div class="bg-gradient"></div>
      </div>
      <div class="header-content">
        <div class="user-info" v-if="userStore.userInfo">
          <div class="user-avatar">
            <img :src="userStore.userInfo.avatar" alt="用户头像" />
          </div>
          <div class="user-details">
            <div class="user-name">{{ userStore.userInfo.nickname }}</div>
            <div class="user-phone">账号: {{ maskPhone(userStore.userInfo.phone) }}</div>
          </div>
          <div class="settings-icon" @click="showSettings">
            ⚙️
          </div>
        </div>
        <div class="user-info empty" v-else>
          <div class="user-avatar empty" @click="goToLogin">
            <span>👤</span>
          </div>
          <div class="user-details">
            <div class="user-name" @click="goToLogin">点击登录</div>
          </div>
        </div>
      </div>
      
      <div class="stats-row" v-if="userStore.userInfo">
        <div class="stat-item">
          <div class="stat-value">{{ orderStore.orders.length }}</div>
          <div class="stat-label">我的订单</div>
        </div>
        <div class="stat-divider"></div>
        <div class="stat-item">
          <div class="stat-value">{{ orderStore.favorites.length }}</div>
          <div class="stat-label">收藏陪玩</div>
        </div>
        <div class="stat-divider"></div>
        <div class="stat-item">
          <div class="stat-value">0</div>
          <div class="stat-label">优惠券</div>
        </div>
      </div>
    </div>
    
    <div class="scroll-container" v-if="userStore.userInfo">
      <div class="order-section">
        <div class="section-header">
          <span class="section-title">我的预约</span>
          <span class="section-more" @click="setOrderTab('all')">全部订单 →</span>
        </div>
        
        <div class="order-tabs">
          <div 
            class="order-tab" 
            :class="{ active: orderTab === 'all' }"
            @click="setOrderTab('all')"
          >
            <span class="tab-icon">📋</span>
            <span class="tab-text">全部</span>
          </div>
          <div 
            class="order-tab" 
            :class="{ active: orderTab === 'pending' }"
            @click="setOrderTab('pending')"
          >
            <span class="tab-icon">⏳</span>
            <span class="tab-text">待服务</span>
            <span class="tab-badge" v-if="pendingCount > 0">{{ pendingCount }}</span>
          </div>
          <div 
            class="order-tab" 
            :class="{ active: orderTab === 'completed' }"
            @click="setOrderTab('completed')"
          >
            <span class="tab-icon">✅</span>
            <span class="tab-text">已完成</span>
          </div>
        </div>
        
        <div class="order-list">
          <div 
            class="order-card card" 
            v-for="order in filteredOrders" 
            :key="order.id"
          >
            <div class="order-header">
              <div class="order-player">
                <div class="player-avatar-small">
                  <img :src="order.playerAvatar" :alt="order.playerName" />
                </div>
                <div class="player-info">
                  <div class="player-name">{{ order.playerName }}</div>
                  <div class="player-game">{{ order.gameName }}</div>
                </div>
              </div>
              <div class="order-status" :class="order.status">
                {{ order.status === 'pending' ? '待服务' : '已完成' }}
              </div>
            </div>
            
            <div class="order-content">
              <div class="order-detail">
                <span class="detail-label">服务类型:</span>
                <span class="detail-value">
                  {{ order.serviceType === 'hour' ? `${order.serviceAmount}小时` : `${order.serviceAmount}局` }}
                </span>
              </div>
              <div class="order-detail">
                <span class="detail-label">下单时间:</span>
                <span class="detail-value">{{ formatTime(order.createTime) }}</span>
              </div>
              <div class="order-detail" v-if="order.remark">
                <span class="detail-label">备注:</span>
                <span class="detail-value">{{ order.remark }}</span>
              </div>
            </div>
            
            <div class="order-footer">
              <div class="order-price">
                <span class="price-label">订单金额:</span>
                <span class="price-value">¥{{ order.totalPrice }}</span>
              </div>
              <div class="order-actions">
                <button 
                  class="action-btn action-btn-primary" 
                  v-if="order.status === 'pending'"
                  @click="markAsCompleted(order)"
                >
                  确认完成
                </button>
                <button class="action-btn action-btn-secondary" v-else>
                  再次预约
                </button>
              </div>
            </div>
          </div>
          
          <div class="empty-orders" v-if="filteredOrders.length === 0">
            <div class="empty-icon">📭</div>
            <div class="empty-text">暂无订单记录</div>
            <button class="empty-btn gradient-button" @click="goToHome">
              去预约陪玩
            </button>
          </div>
        </div>
      </div>
      
      <div class="favorites-section" v-if="orderStore.favorites.length > 0">
        <div class="section-header">
          <span class="section-title">收藏的陪玩</span>
        </div>
        <div class="favorites-list">
          <div 
            class="favorite-card card" 
            v-for="player in orderStore.favorites" 
            :key="player.id"
            @click="goToDetail(player.id)"
          >
            <div class="favorite-avatar">
              <img :src="player.avatar" :alt="player.nickname" />
            </div>
            <div class="favorite-info">
              <div class="favorite-name">{{ player.nickname }}</div>
              <div class="favorite-game">{{ player.gameName }} · {{ player.rank }}</div>
            </div>
            <div class="favorite-price">
              <span class="price-amount">¥{{ player.pricePerHour }}</span>
              <span class="price-unit">/小时</span>
            </div>
          </div>
        </div>
      </div>
      
      <div class="menu-section">
        <div class="section-header">
          <span class="section-title">更多功能</span>
        </div>
        <div class="menu-list">
          <div class="menu-item card" @click="goToOrders">
            <span class="menu-icon">📋</span>
            <span class="menu-text">我的订单</span>
            <span class="menu-arrow">→</span>
          </div>
          <div class="menu-item card" @click="goToFavorites">
            <span class="menu-icon">❤️</span>
            <span class="menu-text">收藏陪玩</span>
            <span class="menu-arrow">→</span>
          </div>
          <div class="menu-item card" @click="showHelp">
            <span class="menu-icon">❓</span>
            <span class="menu-text">帮助中心</span>
            <span class="menu-arrow">→</span>
          </div>
          <div class="menu-item card" @click="showAbout">
            <span class="menu-icon">ℹ️</span>
            <span class="menu-text">关于我们</span>
            <span class="menu-arrow">→</span>
          </div>
        </div>
      </div>
      
      <div class="logout-section">
        <button class="logout-btn" @click="handleLogout">
          退出登录
        </button>
      </div>
    </div>
    
    <div class="login-prompt" v-else>
      <div class="prompt-icon">🎮</div>
      <div class="prompt-title">登录后即可查看</div>
      <div class="prompt-desc">登录后可预约陪玩、查看订单、收藏喜欢的陪玩</div>
      <button class="prompt-btn gradient-button" @click="goToLogin">
        立即登录
      </button>
    </div>
    
    <div class="bottom-nav">
      <div class="nav-item" @click="goToHome">
        <span class="nav-icon">🏠</span>
        <span class="nav-text">首页</span>
      </div>
      <div class="nav-item" @click="goToList">
        <span class="nav-icon">📋</span>
        <span class="nav-text">列表</span>
      </div>
      <div class="nav-item active">
        <span class="nav-icon">👤</span>
        <span class="nav-text">我的</span>
      </div>
    </div>
    
    <div class="logout-modal" v-if="showLogoutConfirm">
      <div class="modal-content">
        <div class="modal-icon">🚪</div>
        <div class="modal-title">确认退出登录?</div>
        <div class="modal-desc">退出后将无法查看您的订单和收藏</div>
        <div class="modal-actions">
          <button class="modal-btn modal-btn-secondary" @click="cancelLogout">
            取消
          </button>
          <button class="modal-btn modal-btn-primary" @click="confirmLogout">
            确认退出
          </button>
        </div>
      </div>
    </div>
  </div>
</template>

<script setup>
import { ref, computed, onMounted } from 'vue'
import { useRouter } from 'vue-router'
import { useUserStore, useOrderStore } from '@/stores'

const router = useRouter()
const userStore = useUserStore()
const orderStore = useOrderStore()

const orderTab = ref('all')
const showLogoutConfirm = ref(false)

const pendingCount = computed(() => {
  return orderStore.getOrdersByStatus('pending').length
})

const filteredOrders = computed(() => {
  return orderStore.getOrdersByStatus(orderTab.value)
})

onMounted(() => {
  userStore.initUser()
  orderStore.initOrders()
})

const maskPhone = (phone) => {
  if (!phone) return ''
  return phone.replace(/(\d{3})\d{4}(\d{4})/, '$1****$2')
}

const formatTime = (time) => {
  if (!time) return ''
  const date = new Date(time)
  const year = date.getFullYear()
  const month = String(date.getMonth() + 1).padStart(2, '0')
  const day = String(date.getDate()).padStart(2, '0')
  const hour = String(date.getHours()).padStart(2, '0')
  const minute = String(date.getMinutes()).padStart(2, '0')
  return `${year}-${month}-${day} ${hour}:${minute}`
}

const setOrderTab = (tab) => {
  orderTab.value = tab
}

const goToHome = () => {
  router.push('/home')
}

const goToList = () => {
  router.push('/list')
}

const goToLogin = () => {
  router.push('/login')
}

const goToDetail = (id) => {
  router.push(`/detail/${id}`)
}

const goToOrders = () => {
  orderTab.value = 'all'
}

const goToFavorites = () => {
  alert('收藏陪玩功能')
}

const showSettings = () => {
  alert('设置功能')
}

const showHelp = () => {
  alert('帮助中心')
}

const showAbout = () => {
  alert('关于我们')
}

const markAsCompleted = (order) => {
  const index = orderStore.orders.findIndex(o => o.id === order.id)
  if (index > -1) {
    orderStore.orders[index].status = 'completed'
    localStorage.setItem('orders', JSON.stringify(orderStore.orders))
  }
}

const handleLogout = () => {
  showLogoutConfirm.value = true
}

const cancelLogout = () => {
  showLogoutConfirm.value = false
}

const confirmLogout = () => {
  userStore.logout()
  showLogoutConfirm.value = false
  router.push('/login')
}
</script>

<style scoped>
.profile-page {
  min-height: 100vh;
  display: flex;
  flex-direction: column;
  padding-bottom: 70px;
  background: linear-gradient(135deg, #0f0c29 0%, #302b63 50%, #24243e 100%);
}

.profile-header {
  position: relative;
  overflow: hidden;
}

.header-bg {
  position: absolute;
  top: 0;
  left: 0;
  right: 0;
  bottom: 0;
  z-index: 0;
}

.bg-gradient {
  width: 100%;
  height: 100%;
  background: linear-gradient(135deg, #667eea 0%, #764ba2 50%, #f093fb 100%);
  opacity: 0.3;
}

.header-content {
  position: relative;
  z-index: 1;
  padding: 50px 20px 20px;
}

.user-info {
  display: flex;
  align-items: center;
  gap: 16px;
}

.user-avatar {
  width: 72px;
  height: 72px;
  border-radius: 50%;
  overflow: hidden;
  border: 3px solid rgba(255, 255, 255, 0.3);
  flex-shrink: 0;
}

.user-avatar img {
  width: 100%;
  height: 100%;
  object-fit: cover;
}

.user-avatar.empty {
  background: rgba(255, 255, 255, 0.2);
  display: flex;
  align-items: center;
  justify-content: center;
  font-size: 32px;
  cursor: pointer;
}

.user-details {
  flex: 1;
  display: flex;
  flex-direction: column;
  gap: 4px;
}

.user-name {
  font-size: 20px;
  font-weight: 700;
  cursor: pointer;
}

.user-phone {
  font-size: 13px;
  color: rgba(255, 255, 255, 0.7);
}

.settings-icon {
  font-size: 24px;
  cursor: pointer;
}

.stats-row {
  position: relative;
  z-index: 1;
  display: flex;
  align-items: center;
  justify-content: space-around;
  padding: 20px;
  margin: 16px;
  background: rgba(255, 255, 255, 0.1);
  backdrop-filter: blur(10px);
  border-radius: 16px;
  border: 1px solid rgba(255, 255, 255, 0.1);
}

.stat-item {
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: 4px;
}

.stat-value {
  font-size: 24px;
  font-weight: 700;
}

.stat-label {
  font-size: 12px;
  color: rgba(255, 255, 255, 0.6);
}

.stat-divider {
  width: 1px;
  height: 30px;
  background: rgba(255, 255, 255, 0.2);
}

.scroll-container {
  flex: 1;
  overflow-y: auto;
  padding: 0 16px;
}

.order-section, .favorites-section, .menu-section {
  margin-bottom: 20px;
}

.section-header {
  display: flex;
  align-items: center;
  justify-content: space-between;
  margin-bottom: 12px;
}

.section-title {
  font-size: 16px;
  font-weight: 600;
}

.section-more {
  font-size: 13px;
  color: rgba(255, 255, 255, 0.5);
  cursor: pointer;
}

.order-tabs {
  display: flex;
  gap: 12px;
  margin-bottom: 16px;
}

.order-tab {
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: 6px;
  padding: 12px 24px;
  background: rgba(255, 255, 255, 0.05);
  border-radius: 12px;
  border: 1px solid rgba(255, 255, 255, 0.1);
  cursor: pointer;
  position: relative;
}

.order-tab.active {
  background: rgba(102, 126, 234, 0.2);
  border-color: rgba(102, 126, 234, 0.4);
}

.tab-icon {
  font-size: 24px;
}

.tab-text {
  font-size: 13px;
  color: rgba(255, 255, 255, 0.7);
}

.order-tab.active .tab-text {
  color: #667eea;
}

.tab-badge {
  position: absolute;
  top: 4px;
  right: 8px;
  min-width: 18px;
  height: 18px;
  background: #ff6b6b;
  color: #fff;
  font-size: 10px;
  border-radius: 9px;
  display: flex;
  align-items: center;
  justify-content: center;
  padding: 0 4px;
}

.order-list {
  display: flex;
  flex-direction: column;
  gap: 12px;
}

.order-card {
  padding: 16px;
}

.order-header {
  display: flex;
  align-items: center;
  justify-content: space-between;
  margin-bottom: 12px;
  padding-bottom: 12px;
  border-bottom: 1px solid rgba(255, 255, 255, 0.05);
}

.order-player {
  display: flex;
  align-items: center;
  gap: 10px;
}

.player-avatar-small {
  width: 44px;
  height: 44px;
  border-radius: 10px;
  overflow: hidden;
  flex-shrink: 0;
}

.player-avatar-small img {
  width: 100%;
  height: 100%;
  object-fit: cover;
}

.player-info {
  display: flex;
  flex-direction: column;
  gap: 2px;
}

.player-name {
  font-size: 15px;
  font-weight: 500;
}

.player-game {
  font-size: 12px;
  color: rgba(255, 255, 255, 0.5);
}

.order-status {
  font-size: 13px;
  padding: 4px 12px;
  border-radius: 12px;
}

.order-status.pending {
  background: rgba(255, 193, 7, 0.2);
  color: #ffc107;
}

.order-status.completed {
  background: rgba(76, 175, 80, 0.2);
  color: #4caf50;
}

.order-content {
  display: flex;
  flex-direction: column;
  gap: 8px;
  margin-bottom: 12px;
}

.order-detail {
  display: flex;
  align-items: center;
  gap: 8px;
}

.detail-label {
  font-size: 13px;
  color: rgba(255, 255, 255, 0.5);
  flex-shrink: 0;
}

.detail-value {
  font-size: 13px;
  color: rgba(255, 255, 255, 0.8);
}

.order-footer {
  display: flex;
  align-items: center;
  justify-content: space-between;
  padding-top: 12px;
  border-top: 1px solid rgba(255, 255, 255, 0.05);
}

.order-price {
  display: flex;
  align-items: baseline;
  gap: 4px;
}

.price-label {
  font-size: 13px;
  color: rgba(255, 255, 255, 0.5);
}

.price-value {
  font-size: 18px;
  font-weight: 700;
  background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
  -webkit-background-clip: text;
  -webkit-text-fill-color: transparent;
  background-clip: text;
}

.order-actions {
  display: flex;
  gap: 10px;
}

.action-btn {
  padding: 8px 16px;
  border-radius: 16px;
  font-size: 13px;
}

.action-btn-secondary {
  background: rgba(255, 255, 255, 0.1);
  color: rgba(255, 255, 255, 0.7);
}

.action-btn-primary {
  background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
  color: #fff;
}

.empty-orders {
  display: flex;
  flex-direction: column;
  align-items: center;
  padding: 40px 20px;
}

.empty-icon {
  font-size: 48px;
  margin-bottom: 12px;
}

.empty-text {
  font-size: 14px;
  color: rgba(255, 255, 255, 0.5);
  margin-bottom: 16px;
}

.empty-btn {
  padding: 12px 32px;
  font-size: 14px;
}

.favorites-list {
  display: flex;
  flex-direction: column;
  gap: 10px;
}

.favorite-card {
  display: flex;
  align-items: center;
  gap: 12px;
  padding: 12px;
  cursor: pointer;
}

.favorite-avatar {
  width: 56px;
  height: 56px;
  border-radius: 12px;
  overflow: hidden;
  flex-shrink: 0;
}

.favorite-avatar img {
  width: 100%;
  height: 100%;
  object-fit: cover;
}

.favorite-info {
  flex: 1;
  display: flex;
  flex-direction: column;
  gap: 4px;
}

.favorite-name {
  font-size: 15px;
  font-weight: 500;
}

.favorite-game {
  font-size: 12px;
  color: rgba(255, 255, 255, 0.5);
}

.favorite-price {
  display: flex;
  align-items: baseline;
  gap: 2px;
}

.price-amount {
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
}

.menu-list {
  display: flex;
  flex-direction: column;
  gap: 10px;
}

.menu-item {
  display: flex;
  align-items: center;
  gap: 12px;
  padding: 14px 16px;
  cursor: pointer;
}

.menu-icon {
  font-size: 20px;
  width: 28px;
  text-align: center;
}

.menu-text {
  flex: 1;
  font-size: 15px;
}

.menu-arrow {
  font-size: 14px;
  color: rgba(255, 255, 255, 0.4);
}

.logout-section {
  padding: 20px 0;
}

.logout-btn {
  width: 100%;
  padding: 14px;
  background: rgba(255, 107, 107, 0.1);
  color: #ff6b6b;
  border-radius: 12px;
  font-size: 15px;
  border: 1px solid rgba(255, 107, 107, 0.3);
}

.login-prompt {
  flex: 1;
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  padding: 40px;
}

.prompt-icon {
  font-size: 64px;
  margin-bottom: 20px;
}

.prompt-title {
  font-size: 18px;
  font-weight: 600;
  margin-bottom: 8px;
}

.prompt-desc {
  font-size: 14px;
  color: rgba(255, 255, 255, 0.5);
  text-align: center;
  margin-bottom: 24px;
}

.prompt-btn {
  padding: 14px 48px;
  font-size: 15px;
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

.logout-modal {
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

.modal-content {
  width: 80%;
  max-width: 300px;
  background: linear-gradient(135deg, #1a1635 0%, #2a244a 100%);
  border-radius: 20px;
  padding: 32px 24px;
  text-align: center;
  border: 1px solid rgba(255, 255, 255, 0.1);
}

.modal-icon {
  font-size: 48px;
  margin-bottom: 16px;
}

.modal-title {
  font-size: 18px;
  font-weight: 600;
  margin-bottom: 8px;
}

.modal-desc {
  font-size: 13px;
  color: rgba(255, 255, 255, 0.5);
  margin-bottom: 24px;
}

.modal-actions {
  display: flex;
  gap: 12px;
}

.modal-btn {
  flex: 1;
  padding: 12px;
  border-radius: 12px;
  font-size: 14px;
  font-weight: 500;
}

.modal-btn-secondary {
  background: rgba(255, 255, 255, 0.1);
  color: rgba(255, 255, 255, 0.7);
}

.modal-btn-primary {
  background: #ff6b6b;
  color: #fff;
}
</style>
