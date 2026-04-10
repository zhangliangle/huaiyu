<script setup>
import { ref } from 'vue'
import { RouterLink } from 'vue-router'

// 移动端菜单状态管理
const mobileMenuOpen = ref(false)

// 切换移动端菜单
const toggleMobileMenu = () => {
  mobileMenuOpen.value = !mobileMenuOpen.value
}

// 关闭移动端菜单
const closeMobileMenu = () => {
  mobileMenuOpen.value = false
}
</script>

<template>
  <header class="navbar">
    <div class="container">
      <div class="logo">
        <RouterLink to="/" class="logo-link">
          <h1>宿州淮宇节能科技有限公司</h1>
        </RouterLink>
      </div>
      <nav class="nav-links">
        <RouterLink to="/" class="nav-link" @click="closeMobileMenu">首页</RouterLink>
        <RouterLink to="/products" class="nav-link" @click="closeMobileMenu">产品中心</RouterLink>
        <RouterLink to="/advantages" class="nav-link" @click="closeMobileMenu">产品优势</RouterLink>
        <RouterLink to="/applications" class="nav-link" @click="closeMobileMenu">应用场景</RouterLink>
        <RouterLink to="/about" class="nav-link" @click="closeMobileMenu">关于我们</RouterLink>
        <RouterLink to="/contact" class="nav-link" @click="closeMobileMenu">联系我们</RouterLink>
      </nav>
      <div class="mobile-menu-btn" @click="toggleMobileMenu">
        <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"
          stroke-linecap="round" stroke-linejoin="round">
          <line x1="3" y1="12" x2="21" y2="12"></line>
          <line x1="3" y1="6" x2="21" y2="6"></line>
          <line x1="3" y1="18" x2="21" y2="18"></line>
        </svg>
      </div>
    </div>
    <!-- 移动端菜单 -->
    <div class="mobile-menu" :class="{ active: mobileMenuOpen }">
      <RouterLink to="/" class="mobile-nav-link" @click="closeMobileMenu">首页</RouterLink>
      <RouterLink to="/products" class="mobile-nav-link" @click="closeMobileMenu">产品中心</RouterLink>
      <RouterLink to="/advantages" class="mobile-nav-link" @click="closeMobileMenu">产品优势</RouterLink>
      <RouterLink to="/applications" class="mobile-nav-link" @click="closeMobileMenu">应用场景</RouterLink>
      <RouterLink to="/about" class="mobile-nav-link" @click="closeMobileMenu">关于我们</RouterLink>
      <RouterLink to="/contact" class="mobile-nav-link" @click="closeMobileMenu">联系我们</RouterLink>
    </div>
  </header>
</template>

<style scoped>
/* 导航栏 */
.navbar {
  background-color: #fff;
  box-shadow: 0 2px 4px rgba(0, 0, 0, 0.1);
  position: fixed;
  top: 0;
  left: 0;
  right: 0;
  z-index: 1000;
}

.navbar .container {
  display: flex;
  justify-content: space-between;
  align-items: center;
  padding: 15px 20px;
  max-width: 1200px;
  margin: 0 auto;
}

.logo h1 {
  font-size: 24px;
  color: #0066cc;
  margin: 0;
}

.logo-link {
  text-decoration: none;
  color: #0066cc;
}

.nav-links {
  display: flex;
  gap: 20px;
}

.nav-link {
  text-decoration: none;
  color: #333;
  font-size: 16px;
  transition: color 0.3s;
  position: relative;
}

.nav-link:hover,
.router-link-active {
  color: #0066cc;
}

.nav-link::after {
  content: '';
  position: absolute;
  width: 0;
  height: 2px;
  bottom: -5px;
  left: 0;
  background-color: #0066cc;
  transition: width 0.3s;
}

.nav-link:hover::after,
.router-link-active::after {
  width: 100%;
}

.mobile-menu-btn {
  display: none;
  color: #333;
  cursor: pointer;
  font-size: 24px;
}

/* 移动端菜单 */
.mobile-menu {
  position: fixed;
  top: 70px;
  left: 0;
  right: 0;
  background-color: #fff;
  box-shadow: 0 2px 10px rgba(0, 0, 0, 0.1);
  padding: 20px;
  z-index: 999;
  display: none;
}

.mobile-menu.active {
  display: block;
}

.mobile-nav-link {
  display: block;
  padding: 15px 0;
  text-decoration: none;
  color: #333;
  font-size: 16px;
  transition: color 0.3s;
}

.mobile-nav-link:hover {
  color: #0066cc;
}

/* 响应式设计 */
@media (max-width: 768px) {
  .navbar .nav-links {
    display: none;
  }

  .mobile-menu-btn {
    display: block;
  }
}

@media (max-width: 480px) {
  .logo h1 {
    font-size: 20px;
  }
}
</style>