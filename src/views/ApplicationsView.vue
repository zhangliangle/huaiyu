<script setup>
import Navbar from '../components/Navbar.vue'
import Footer from '../components/Footer.vue'
import xny1 from '../assets/applyarea/xny1.jpg'
import gy1 from '../assets/bj2.png'

</script>

<template>
  <div class="applications-view">
    <!-- 导航栏 -->
    <Navbar />

    <!-- 页面内容 -->
    <section class="applications-content">
      <div class="container">
        <h2>应用场景</h2>
        <p class="section-description">淮宇铝合金管道广泛应用于多个行业领域，为不同场景提供专业的流体输送解决方案</p>

        <div class="application-grid">
          <div class="application-card">
            <div class="application-image">
              <img :src="gy1" alt="工业自动化" />
            </div>
            <h4>工业自动化</h4>
            <p>为工厂自动化系统提供压缩空气、真空、惰性气体等流体输送管道。铝合金管道的轻量化设计和快速安装特性，特别适合自动化生产线的改造和扩建。</p>
            <div class="application-features">
              <h5>适用场景：</h5>
              <ul>
                <li>汽车制造生产线</li>
                <li>电子电器装配线</li>
                <li>包装机械系统</li>
                <li>机器人工作站</li>
              </ul>
            </div>
          </div>
          <div class="application-card">
            <div class="application-image">
              <img
                src="https://trae-api-cn.mchost.guru/api/ide/v1/text_to_image?prompt=aluminum%20pipes%20in%20food%20processing%20plant&image_size=landscape_4_3"
                alt="食品制药" />
            </div>
            <h4>食品制药</h4>
            <p>符合卫生标准，适用于食品加工、制药生产等对清洁要求高的环境。铝合金管道的光滑内壁不易积尘，易于清洁，满足GMP等卫生标准要求。</p>
            <div class="application-features">
              <h5>适用场景：</h5>
              <ul>
                <li>食品加工车间</li>
                <li>制药生产厂房</li>
                <li>饮料灌装线</li>
                <li>乳制品加工厂</li>
              </ul>
            </div>
          </div>
          <div class="application-card">
            <div class="application-image">
              <img
                src="https://trae-api-cn.mchost.guru/api/ide/v1/text_to_image?prompt=aluminum%20pipes%20in%20building%20construction&image_size=landscape_4_3"
                alt="建筑暖通" />
            </div>
            <h4>建筑暖通</h4>
            <p>用于中央空调、通风系统的流体输送，美观耐用。铝合金管道的耐腐蚀性能和轻量化特性，特别适合高层建筑的暖通系统安装。</p>
            <div class="application-features">
              <h5>适用场景：</h5>
              <ul>
                <li>商业写字楼</li>
                <li>酒店宾馆</li>
                <li>医院大楼</li>
                <li>大型商场</li>
              </ul>
            </div>
          </div>
          <div class="application-card">
            <div class="application-image">
              <img :src="xny1" alt="新能源" />
            </div>
            <h4>新能源</h4>
            <p>为太阳能、风能等新能源设施提供冷却、介质输送等管道系统。铝合金管道的耐腐蚀性能和轻量化特性，特别适合户外新能源设施的长期使用。</p>
            <div class="application-features">
              <h5>适用场景：</h5>
              <ul>
                <li>太阳能发电站</li>
                <li>风力发电场</li>
                <li>储能系统</li>
                <li>新能源汽车工厂</li>
              </ul>
            </div>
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
.applications-view {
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
.applications-content {
  padding: 120px 0 80px;
}

.applications-content h2 {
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

.application-grid {
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(300px, 1fr));
  gap: 30px;
}

.application-card {
  background-color: #fff;
  border-radius: 8px;
  box-shadow: 0 2px 10px rgba(0, 0, 0, 0.1);
  overflow: hidden;
  transition: transform 0.3s;
}

.application-card:hover {
  transform: translateY(-5px);
}

.application-image {
  height: 200px;
  overflow: hidden;
}

.application-image img {
  width: 100%;
  height: 100%;
  object-fit: cover;
  transition: transform 0.3s;
}

.application-card:hover .application-image img {
  transform: scale(1.05);
}

.application-card h4 {
  font-size: 20px;
  margin: 20px;
  color: #333;
}

.application-card p {
  margin: 0 20px 20px;
  color: #666;
  font-size: 14px;
  line-height: 1.6;
}

.application-features {
  margin: 0 20px 20px;
}

.application-features h5 {
  font-size: 16px;
  margin-bottom: 10px;
  color: #333;
}

.application-features ul {
  list-style: none;
  padding: 0;
}

.application-features li {
  padding: 5px 0;
  padding-left: 20px;
  position: relative;
  color: #666;
  font-size: 14px;
}

.application-features li:before {
  content: "•";
  color: #0066cc;
  font-size: 16px;
  position: absolute;
  left: 0;
  top: 5px;
}

/* 响应式设计 */
@media (max-width: 768px) {
  .applications-content h2 {
    font-size: 32px;
  }

  .section-description {
    font-size: 16px;
  }

  .application-grid {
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

.applications-view section {
  animation: fadeIn 0.6s ease-out;
}
</style>