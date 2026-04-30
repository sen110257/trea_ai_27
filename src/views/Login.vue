<template>
  <div class="login-page">
    <div class="login-bg">
      <div class="bg-circle bg-circle-1"></div>
      <div class="bg-circle bg-circle-2"></div>
      <div class="bg-circle bg-circle-3"></div>
    </div>
    
    <div class="login-content">
      <div class="login-header">
        <div class="logo">
          <span class="logo-icon">🎮</span>
          <h1 class="logo-title">游戏陪玩</h1>
        </div>
        <p class="slogan">专业陪玩，轻松上分</p>
      </div>
      
      <div class="login-tabs">
        <div 
          class="tab-item" 
          :class="{ active: currentTab === 'login' }"
          @click="currentTab = 'login'"
        >
          登录
        </div>
        <div 
          class="tab-item" 
          :class="{ active: currentTab === 'register' }"
          @click="currentTab = 'register'"
        >
          注册
        </div>
      </div>
      
      <div class="login-form card">
        <div class="form-item">
          <div class="input-wrapper">
            <span class="input-icon">📱</span>
            <input 
              type="tel" 
              v-model="formData.phone" 
              placeholder="请输入手机号"
              maxlength="11"
            />
          </div>
          <p class="error-tip" v-if="errors.phone">{{ errors.phone }}</p>
        </div>
        
        <div class="form-item">
          <div class="input-wrapper">
            <span class="input-icon">🔒</span>
            <input 
              type="password" 
              v-model="formData.password" 
              placeholder="请输入密码"
              :type="showPassword ? 'text' : 'password'"
            />
            <span class="password-toggle" @click="showPassword = !showPassword">
              {{ showPassword ? '🙈' : '👁️' }}
            </span>
          </div>
          <p class="error-tip" v-if="errors.password">{{ errors.password }}</p>
        </div>
        
        <div class="form-item" v-if="currentTab === 'register'">
          <div class="input-wrapper">
            <span class="input-icon">✏️</span>
            <input 
              type="text" 
              v-model="formData.nickname" 
              placeholder="请输入昵称（选填）"
              maxlength="12"
            />
          </div>
        </div>
        
        <div class="form-item" v-if="currentTab === 'register'">
          <div class="input-wrapper">
            <span class="input-icon">🔒</span>
            <input 
              type="password" 
              v-model="formData.confirmPassword" 
              placeholder="请确认密码"
              :type="showConfirmPassword ? 'text' : 'password'"
            />
            <span class="password-toggle" @click="showConfirmPassword = !showConfirmPassword">
              {{ showConfirmPassword ? '🙈' : '👁️' }}
            </span>
          </div>
          <p class="error-tip" v-if="errors.confirmPassword">{{ errors.confirmPassword }}</p>
        </div>
        
        <button 
          class="submit-btn gradient-button" 
          :class="{ loading: isLoading }"
          @click="handleSubmit"
          :disabled="isLoading"
        >
          <span v-if="isLoading">加载中...</span>
          <span v-else>{{ currentTab === 'login' ? '登 录' : '注 册' }}</span>
        </button>
        
        <p class="agree-tip" v-if="currentTab === 'register'">
          注册即表示同意 <span class="link-text">用户协议</span> 和 <span class="link-text">隐私政策</span>
        </p>
      </div>
      
      <div class="quick-login">
        <p>其他登录方式</p>
        <div class="quick-login-icons">
          <div class="quick-icon">
            <span>📱</span>
            <span>微信</span>
          </div>
          <div class="quick-icon">
            <span>🐧</span>
            <span>QQ</span>
          </div>
          <div class="quick-icon">
            <span>💬</span>
            <span>微博</span>
          </div>
        </div>
      </div>
    </div>
  </div>
</template>

<script setup>
import { ref, reactive, onMounted } from 'vue'
import { useRouter, useRoute } from 'vue-router'
import { useUserStore } from '@/stores'
import api from '@/api'

const router = useRouter()
const route = useRoute()
const userStore = useUserStore()

const currentTab = ref('login')
const showPassword = ref(false)
const showConfirmPassword = ref(false)
const isLoading = ref(false)

const formData = reactive({
  phone: '',
  password: '',
  confirmPassword: '',
  nickname: ''
})

const errors = reactive({
  phone: '',
  password: '',
  confirmPassword: ''
})

onMounted(() => {
  userStore.initUser()
  if (userStore.isLoggedIn) {
    const redirect = route.query.redirect || '/home'
    router.push(redirect)
  }
})

const validatePhone = () => {
  const phoneRegex = /^1[3-9]\d{9}$/
  if (!formData.phone) {
    errors.phone = '请输入手机号'
    return false
  }
  if (!phoneRegex.test(formData.phone)) {
    errors.phone = '请输入正确的手机号'
    return false
  }
  errors.phone = ''
  return true
}

const validatePassword = () => {
  if (!formData.password) {
    errors.password = '请输入密码'
    return false
  }
  if (formData.password.length < 6) {
    errors.password = '密码不能少于6位'
    return false
  }
  errors.password = ''
  return true
}

const validateConfirmPassword = () => {
  if (currentTab.value !== 'register') return true
  if (!formData.confirmPassword) {
    errors.confirmPassword = '请确认密码'
    return false
  }
  if (formData.confirmPassword !== formData.password) {
    errors.confirmPassword = '两次密码不一致'
    return false
  }
  errors.confirmPassword = ''
  return true
}

const handleSubmit = async () => {
  const isPhoneValid = validatePhone()
  const isPasswordValid = validatePassword()
  const isConfirmValid = validateConfirmPassword()
  
  if (!isPhoneValid || !isPasswordValid || !isConfirmValid) return
  
  isLoading.value = true
  
  try {
    let res
    if (currentTab.value === 'login') {
      res = await api.login(formData.phone, formData.password)
    } else {
      res = await api.register(formData.phone, formData.password, formData.nickname)
    }
    
    if (res.code === 200) {
      if (currentTab.value === 'login') {
        userStore.login(res.data)
      } else {
        userStore.register(res.data)
      }
      const redirect = route.query.redirect || '/home'
      router.push(redirect)
    } else {
      alert(res.message || '操作失败')
    }
  } catch (error) {
    alert('网络错误，请稍后重试')
  } finally {
    isLoading.value = false
  }
}
</script>

<style scoped>
.login-page {
  min-height: 100vh;
  position: relative;
  overflow: hidden;
}

.login-bg {
  position: absolute;
  top: 0;
  left: 0;
  right: 0;
  bottom: 0;
  z-index: 0;
}

.bg-circle {
  position: absolute;
  border-radius: 50%;
  filter: blur(80px);
  opacity: 0.5;
}

.bg-circle-1 {
  width: 300px;
  height: 300px;
  background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
  top: -100px;
  right: -100px;
}

.bg-circle-2 {
  width: 250px;
  height: 250px;
  background: linear-gradient(135deg, #f093fb 0%, #f5576c 100%);
  bottom: -80px;
  left: -80px;
}

.bg-circle-3 {
  width: 200px;
  height: 200px;
  background: linear-gradient(135deg, #4facfe 0%, #00f2fe 100%);
  top: 50%;
  left: 50%;
  transform: translate(-50%, -50%);
}

.login-content {
  position: relative;
  z-index: 1;
  padding: 60px 24px 24px;
  min-height: 100vh;
  display: flex;
  flex-direction: column;
}

.login-header {
  text-align: center;
  margin-bottom: 40px;
}

.logo {
  display: flex;
  align-items: center;
  justify-content: center;
  gap: 12px;
  margin-bottom: 12px;
}

.logo-icon {
  font-size: 48px;
}

.logo-title {
  font-size: 32px;
  font-weight: 700;
  background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
  -webkit-background-clip: text;
  -webkit-text-fill-color: transparent;
  background-clip: text;
}

.slogan {
  color: rgba(255, 255, 255, 0.7);
  font-size: 14px;
}

.login-tabs {
  display: flex;
  background: rgba(255, 255, 255, 0.05);
  border-radius: 12px;
  padding: 4px;
  margin-bottom: 24px;
}

.tab-item {
  flex: 1;
  text-align: center;
  padding: 12px 0;
  border-radius: 10px;
  font-size: 16px;
  font-weight: 500;
  color: rgba(255, 255, 255, 0.6);
  transition: all 0.3s;
  cursor: pointer;
}

.tab-item.active {
  background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
  color: #fff;
}

.login-form {
  padding: 24px;
  margin-bottom: 24px;
}

.form-item {
  margin-bottom: 16px;
}

.input-wrapper {
  display: flex;
  align-items: center;
  background: rgba(255, 255, 255, 0.05);
  border-radius: 12px;
  padding: 14px 16px;
  border: 1px solid rgba(255, 255, 255, 0.1);
  transition: border-color 0.3s;
}

.input-wrapper:focus-within {
  border-color: rgba(102, 126, 234, 0.5);
}

.input-icon {
  font-size: 18px;
  margin-right: 12px;
}

.input-wrapper input {
  flex: 1;
  color: #fff;
  font-size: 15px;
}

.input-wrapper input::placeholder {
  color: rgba(255, 255, 255, 0.4);
}

.password-toggle {
  font-size: 18px;
  cursor: pointer;
  user-select: none;
}

.error-tip {
  color: #ff6b6b;
  font-size: 12px;
  margin-top: 6px;
  padding-left: 4px;
}

.submit-btn {
  width: 100%;
  padding: 16px;
  font-size: 16px;
  font-weight: 600;
  margin-top: 8px;
}

.submit-btn.loading {
  opacity: 0.7;
  cursor: not-allowed;
}

.agree-tip {
  font-size: 12px;
  color: rgba(255, 255, 255, 0.5);
  text-align: center;
  margin-top: 16px;
  line-height: 1.5;
}

.link-text {
  color: #667eea;
  cursor: pointer;
}

.quick-login {
  margin-top: auto;
  text-align: center;
}

.quick-login p {
  color: rgba(255, 255, 255, 0.5);
  font-size: 13px;
  margin-bottom: 16px;
}

.quick-login-icons {
  display: flex;
  justify-content: center;
  gap: 32px;
}

.quick-icon {
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: 8px;
  cursor: pointer;
}

.quick-icon span:first-child {
  font-size: 32px;
  background: rgba(255, 255, 255, 0.1);
  width: 56px;
  height: 56px;
  border-radius: 50%;
  display: flex;
  align-items: center;
  justify-content: center;
}

.quick-icon span:last-child {
  font-size: 12px;
  color: rgba(255, 255, 255, 0.6);
}
</style>
