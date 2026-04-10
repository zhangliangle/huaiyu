<script setup>
import Navbar from '../components/Navbar.vue'
import Footer from '../components/Footer.vue'
</script>

<template>
  <div class="advantages-view">
    <!-- 导航栏 -->
    <Navbar />

    <!-- 页面内容 -->
    <section class="advantages-content">
      <div class="container">
        <h2>产品优势</h2>
        <p class="section-description">淮宇铝合金管道具有多项核心优势，为您的流体输送系统提供可靠保障</p>

        <div class="advantage-grid">
          <div class="advantage-card">
            <div class="advantage-icon">
              <svg width="48" height="48" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"
                stroke-linecap="round" stroke-linejoin="round">
                <path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z"></path>
              </svg>
            </div>
            <h4>轻量化设计</h4>
            <p>铝合金管道重量仅为同规格钢管的1/3，安装便捷，减少支撑结构成本</p>
          </div>
          <div class="advantage-card">
            <div class="advantage-icon">
              <svg width="48" height="48" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"
                stroke-linecap="round" stroke-linejoin="round">
                <rect x="3" y="3" width="18" height="18" rx="2" ry="2"></rect>
                <path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z"></path>
                <line x1="17.5" y1="6.5" x2="17.51" y2="6.5"></line>
              </svg>
            </div>
            <h4>耐腐蚀性能</h4>
            <p>表面经过特殊处理，具有优异的耐腐蚀性能，延长使用寿命</p>
          </div>
          <div class="advantage-card">
            <div class="advantage-icon">
              <svg width="48" height="48" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"
                stroke-linecap="round" stroke-linejoin="round">
                <polygon
                  points="12 2 15.09 8.26 22 9.27 17 14.14 18.18 21.02 12 17.77 5.82 21.02 7 14.14 2 9.27 8.91 8.26 12 2">
                </polygon>
              </svg>
            </div>
            <h4>高强度结构</h4>
            <p>采用优质铝合金材料，具有高强度、高韧性，可承受较大压力</p>
          </div>
          <div class="advantage-card">
            <div class="advantage-icon">
              <svg width="48" height="48" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"
                stroke-linecap="round" stroke-linejoin="round">
                <circle cx="12" cy="12" r="10"></circle>
                <line x1="12" y1="8" x2="12" y2="12"></line>
                <line x1="12" y1="16" x2="12.01" y2="16"></line>
              </svg>
            </div>
            <h4>安装便捷</h4>
            <p>采用模块化设计，安装速度快，减少施工时间和人工成本</p>
          </div>
          <div class="advantage-card">
            <div class="advantage-icon">
              <svg width="48" height="48" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"
                stroke-linecap="round" stroke-linejoin="round">
                <line x1="12" y1="20" x2="12" y2="10"></line>
                <line x1="18" y1="20" x2="18" y2="4"></line>
                <line x1="6" y1="20" x2="6" y2="16"></line>
              </svg>
            </div>
            <h4>节能高效</h4>
            <p>内壁光滑，流体阻力小，减少能源消耗，提高系统效率</p>
          </div>
          <div class="advantage-card">
            <div class="advantage-icon">
              <svg width="48" height="48" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"
                stroke-linecap="round" stroke-linejoin="round">
                <path
                  d="M21 16V8a2 2 0 0 0-1-1.73l-7-4a2 2 0 0 0-2 0l-7 4A2 2 0 0 0 3 8v8a2 2 0 0 0 1 1.73l7 4a2 2 0 0 0 2 0l7-4A2 2 0 0 0 21 16z">
                </path>
                <polyline points="3.27 6.96 12 12.01 20.73 6.96"></polyline>
                <line x1="12" y1="22.08" x2="12" y2="12"></line>
              </svg>
            </div>
            <h4>环保可持续</h4>
            <p>铝合金材料可100%回收利用，符合环保要求，减少对环境的影响</p>
          </div>
        </div>
      </div>
    </section>

    <!-- 页脚 -->
    <Footer />
  </div>
</template>

<style scoped>
/* 全局样式 */
.advantages-view {
  font-family: Arial, sans-serif;
  color: #333;
  line-height: 1.6;
  width: 100%;
}

.container {
  max-width: 1200px;
  margin: 0 auto;
  padding: 0 20px;
}

/* 页面内容 */
.advantages-content {
  padding: 120px 0 80px;
}

.advantages-content h2 {
  font-size: 36px;
  text-align: center;
  margin-bottom: 20px;
  color: #333;
}

.section-description {
  text-align: center;
  font-size: 18px;
  color: #666;
  margin-bottom: 60px;
  max-width: 800px;
  margin-left: auto;
  margin-right: auto;
}

.advantage-grid {
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(250px, 1fr));
  gap: 30px;
}

.advantage-card {
  background-color: #fff;
  padding: 30px;
  border-radius: 8px;
  box-shadow: 0 2px 10px rgba(0, 0, 0, 0.1);
  text-align: center;
  transition: transform 0.3s;
}

.advantage-card:hover {
  transform: translateY(-5px);
}

.advantage-icon {
  color: #0066cc;
  margin-bottom: 20px;
}

.advantage-card h4 {
  font-size: 18px;
  margin-bottom: 15px;
  color: #333;
}

.advantage-card p {
  color: #666;
  font-size: 14px;
}

/* 响应式设计 */
@media (max-width: 768px) {
  .advantages-content h2 {
    font-size: 32px;
  }

  .section-description {
    font-size: 16px;
  }

  .advantage-grid {
    grid-template-columns: 1fr;
  }
}

/* 平滑滚动 */
html {
  scroll-behavior: smooth;
}

/* 加载动画 */
@keyframes fadeIn {
  from {
    opacity: 0;
    transform: translateY(20px);
  }

  to {
    opacity: 1;
    transform: translateY(0);
  }
}

.advantages-view section {
  animation: fadeIn 0.6s ease-out;
}
</style>