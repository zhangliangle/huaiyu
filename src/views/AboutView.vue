<script setup>
import Navbar from '../components/Navbar.vue'
import Footer from '../components/Footer.vue'
</script>

<template>
  <!-- 关于我们 -->
  <div class="about-view">
    <!-- 导航栏 -->
    <Navbar />

    <!-- 页面内容 -->
    <section class="about-content">
      <div class="container">
        <h2>关于淮宇</h2>
        <p class="section-description">专业从事铝合金管道销售的高新技术企业</p>

        <div class="about-main">
          <div class="about-text">
            <p>宿州淮宇节能科技有限公司成立于2024年，是一家专业从事铝合金管道销售的高新技术企业。公司位于安徽省宿州市，专注于从事铝合金管道销售、安装于一体的企业。</p>
            <p>
              我们拥有先进的销售团队，致力于为客户提供高品质的铝合金管道产品和完善的解决方案。公司产品广泛应用于工业自动化、食品制药、建筑暖通、新能源等领域，凭借优异的产品质量和完善的服务体系，赢得了广大客户的信赖和支持。
            </p>
            <!-- <p>淮宇始终坚持"品质第一、客户至上"的经营理念，不断创新和进步。我们通过了ISO9001质量管理体系认证和ISO14001环境管理体系认证，产品符合国家标准和行业规范。</p> -->
            <p>未来，淮宇将继续加大研发投入，拓展产品应用领域，为客户提供更优质的产品和服务，成为铝合金管道行业的领先企业。</p>
          </div>
          <!-- <div class="about-image">
            <img
              src="https://trae-api-cn.mchost.guru/api/ide/v1/text_to_image?prompt=aluminum%20pipe%20manufacturing%20factory%20with%20modern%20equipment&image_size=landscape_16_9"
              alt="淮宇工厂" />
          </div> -->
        </div>

        <!-- 公司优势 -->
        <div class="company-advantages">
          <h3>公司优势</h3>
          <div class="advantage-grid">
            <!-- <div class="advantage-item">
              <div class="advantage-icon">
                <svg width="48" height="48" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"
                  stroke-linecap="round" stroke-linejoin="round">
                  <polygon
                    points="12 2 15.09 8.26 22 9.27 17 14.14 18.18 21.02 12 17.77 5.82 21.02 7 14.14 2 9.27 8.91 8.26 12 2">
                  </polygon>
                </svg>
              </div>
              <h4>技术实力</h4>
              <p>完善的技术团队，不断提升产品技术，满足客户需求</p>
            </div> -->
            <div class="advantage-item">
              <div class="advantage-icon">
                <svg width="48" height="48" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"
                  stroke-linecap="round" stroke-linejoin="round">
                  <path d="M22 11.08V12a10 10 0 1 1-5.93-9.14"></path>
                  <polyline points="22 4 12 14.01 9 11.01"></polyline>
                </svg>
              </div>
              <h4>品质保证</h4>
              <p>所售卖的产品，均通过国家检测报告，符合国家标准和行业规范</p>
            </div>
            <div class="advantage-item">
              <div class="advantage-icon">
                <svg width="48" height="48" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"
                  stroke-linecap="round" stroke-linejoin="round">
                  <path d="M17 21v-2a4 4 0 0 0-4-4H5a4 4 0 0 0-4 4v2"></path>
                  <circle cx="9" cy="7" r="4"></circle>
                  <path d="M23 21v-2a4 4 0 0 0-3-3.87"></path>
                  <path d="M16 3.13a4 4 0 0 1 0 7.75"></path>
                </svg>
              </div>
              <h4>服务体系</h4>
              <p>完善的售前、售中、售后服务体系，为客户提供全方位支持</p>
            </div>
            <div class="advantage-item">
              <div class="advantage-icon">
                <svg width="48" height="48" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"
                  stroke-linecap="round" stroke-linejoin="round">
                  <line x1="12" y1="20" x2="12" y2="10"></line>
                  <line x1="18" y1="20" x2="18" y2="4"></line>
                  <line x1="6" y1="20" x2="6" y2="16"></line>
                </svg>
              </div>
              <h4>高效物流</h4>
              <p>完善的物流配送网络，确保产品及时送达客户手中</p>
            </div>
          </div>
        </div>

        <!-- 发展历程 -->
        <div class="development-history">
          <h3>发展历程</h3>
          <div class="timeline">
            <div class="timeline-item">
              <div class="timeline-date">2024年</div>
              <div class="timeline-content">
                <h4>公司成立</h4>
                <p>宿州淮宇节能科技有限公司在安徽省宿州市成立，开始铝合金管道的销售</p>
              </div>
            </div>
            <div class="timeline-item">
              <div class="timeline-date">2025年</div>
              <div class="timeline-content">
                <h4>产品认证</h4>
                <p>属于自己的仓库，严格控制生产流程，确保产品质量</p>
              </div>
            </div>
            <div class="timeline-item">
              <div class="timeline-date">2026年</div>
              <div class="timeline-content">
                <h4>继续前进</h4>
                <p>挑战更高目标，为客户提供更好的服务...... </p>
              </div>
            </div>
            <!--  <div class="timeline-item">
              <div class="timeline-date">2018年</div>
              <div class="timeline-content">
                <h4>技术创新</h4>
                <p>研发新型铝合金管道连接技术，获得多项专利</p>
              </div>
            </div>
            <div class="timeline-item">
              <div class="timeline-date">2020年</div>
              <div class="timeline-content">
                <h4>市场拓展</h4>
                <p>产品远销海外，成为行业内知名品牌</p>
              </div>
            </div>
            <div class="timeline-item">
              <div class="timeline-date">2024年</div>
              <div class="timeline-content">
                <h4>持续发展</h4>
                <p>加大研发投入，拓展产品应用领域，引领行业发展</p>
              </div>
            </div> -->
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
.about-view {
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
.about-content {
  padding: 120px 0 80px;
}

.about-content h2 {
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

.about-main {
  display: flex;
  gap: 40px;
  align-items: center;
  margin-bottom: 80px;
}

.about-text {
  flex: 1;
}

.about-text p {
  margin-bottom: 20px;
  font-size: 16px;
  color: #666;
  line-height: 1.8;
}

.about-image {
  flex: 1;
}

.about-image img {
  width: 100%;
  height: auto;
  border-radius: 8px;
  box-shadow: 0 2px 10px rgba(0, 0, 0, 0.1);
}

/* 公司优势 */
.company-advantages {
  margin-bottom: 80px;
}

.company-advantages h3 {
  font-size: 28px;
  text-align: center;
  margin-bottom: 40px;
  color: #333;
}

.advantage-grid {
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(250px, 1fr));
  gap: 30px;
}

.advantage-item {
  background-color: #fff;
  padding: 30px;
  border-radius: 8px;
  box-shadow: 0 2px 10px rgba(0, 0, 0, 0.1);
  text-align: center;
  transition: transform 0.3s;
}

.advantage-item:hover {
  transform: translateY(-5px);
}

.advantage-icon {
  color: #0066cc;
  margin-bottom: 20px;
}

.advantage-item h4 {
  font-size: 18px;
  margin-bottom: 15px;
  color: #333;
}

.advantage-item p {
  color: #666;
  font-size: 14px;
}

/* 发展历程 */
.development-history {
  margin-bottom: 40px;
}

.development-history h3 {
  font-size: 28px;
  text-align: center;
  margin-bottom: 40px;
  color: #333;
}

.timeline {
  position: relative;
  max-width: 800px;
  margin: 0 auto;
}

.timeline::after {
  content: '';
  position: absolute;
  width: 6px;
  background-color: #0066cc;
  top: 0;
  bottom: 0;
  left: 50%;
  margin-left: -3px;
  border-radius: 3px;
}

.timeline-item {
  padding: 10px 40px;
  position: relative;
  width: 50%;
  box-sizing: border-box;
}

.timeline-item:nth-child(odd) {
  left: 0;
}

.timeline-item:nth-child(even) {
  left: 50%;
}

.timeline-date {
  position: absolute;
  top: 15px;
  right: -70px;
  background-color: #0066cc;
  color: white;
  padding: 5px 10px;
  border-radius: 5px;
  font-weight: bold;
}

.timeline-item:nth-child(even) .timeline-date {
  left: -70px;
  right: auto;
}

.timeline-content {
  padding: 20px;
  background-color: white;
  border-radius: 8px;
  box-shadow: 0 2px 10px rgba(0, 0, 0, 0.1);
}

.timeline-content h4 {
  margin-bottom: 10px;
  color: #333;
}

.timeline-content p {
  color: #666;
  font-size: 14px;
}

/* 响应式设计 */
@media (max-width: 768px) {
  .about-content h2 {
    font-size: 32px;
  }

  .section-description {
    font-size: 16px;
  }

  .about-main {
    flex-direction: column;
  }

  .advantage-grid {
    grid-template-columns: 1fr;
  }

  .timeline::after {
    left: 31px;
  }

  .timeline-item {
    width: 100%;
    padding-left: 70px;
    padding-right: 25px;
  }

  .timeline-item:nth-child(even) {
    left: 0%;
  }

  .timeline-date {
    right: auto;
    left: -70px;
  }

  .timeline-item:nth-child(even) .timeline-date {
    left: -70px;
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

.about-view section {
  animation: fadeIn 0.6s ease-out;
}
</style>