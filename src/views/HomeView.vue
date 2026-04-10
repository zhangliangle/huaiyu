<script setup>
import Navbar from '../components/Navbar.vue'
import Footer from '../components/Footer.vue'
</script>

<template>
  <div class="aluminum-pipe-website">
    <!-- 导航栏 -->
    <Navbar />

    <!-- 首页横幅 -->
    <section class="hero">
      <div class="container">
        <div class="hero-content">
          <h2>高品质铝合金管道解决方案</h2>
          <p>专业生产各类铝合金管道，为工业、建筑、能源等领域提供可靠的流体输送系统</p>
          <button class="btn-primary">了解产品</button>
        </div>
      </div>
    </section>

    <!-- 公司简介 -->
    <section class="about" id="about">
      <div class="container">
        <h3>关于淮宇</h3>
        <div class="about-content">
          <div class="about-text">
            <p>宿州淮宇节能科技有限公司是一家专业从事铝合金管道研发、生产和销售的高新技术企业。我们拥有先进的生产设备和技术团队，致力于为客户提供高品质的铝合金管道产品和完善的解决方案。</p>
            <p>公司产品广泛应用于工业自动化、食品制药、建筑暖通、新能源等领域，凭借优异的产品质量和完善的服务体系，赢得了广大客户的信赖和支持。</p>
          </div>
          <div class="about-image">
            <img src="../assets/bj2.png" alt="淮宇工厂" />
          </div>
        </div>
      </div>
    </section>

    <!-- 产品概览 -->
    <section class="products" id="products">
      <div class="container">
        <h3>产品中心</h3>
        <div class="product-grid">
          <div class="product-card">
            <div class="product-image">
              <img
                src="https://trae-api-cn.mchost.guru/api/ide/v1/text_to_image?prompt=aluminum%20alloy%20pipe%20for%20industrial%20use&image_size=square"
                alt="工业级铝合金管道" />
            </div>
            <h4>工业级铝合金管道</h4>
            <p>适用于工业自动化、压缩空气系统等领域，具有高强度、耐腐蚀等特点</p>
            <button class="btn-secondary">查看详情</button>
          </div>
          <div class="product-card">
            <div class="product-image">
              <img
                src="https://trae-api-cn.mchost.guru/api/ide/v1/text_to_image?prompt=aluminum%20pipe%20for%20food%20and%20pharmaceutical%20industry&image_size=square"
                alt="食品级铝合金管道" />
            </div>
            <h4>食品级铝合金管道</h4>
            <p>符合食品卫生标准，适用于食品、制药等对卫生要求严格的行业</p>
            <button class="btn-secondary">查看详情</button>
          </div>
          <div class="product-card">
            <div class="product-image">
              <img
                src="https://trae-api-cn.mchost.guru/api/ide/v1/text_to_image?prompt=aluminum%20pipe%20fittings%20and%20accessories&image_size=square"
                alt="铝合金管道配件" />
            </div>
            <h4>铝合金管道配件</h4>
            <p>提供各类管道连接件、阀门、弯头等配件，确保系统的完整性和可靠性</p>
            <button class="btn-secondary">查看详情</button>
          </div>
        </div>
      </div>
    </section>

    <!-- 产品优势 -->
    <section class="advantages" id="advantages">
      <div class="container">
        <h3>产品优势</h3>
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

    <!-- 应用场景 -->
    <section class="applications" id="applications">
      <div class="container">
        <h3>应用场景</h3>
        <div class="application-grid">
          <div class="application-card">
            <div class="application-image">
              <img
                src="https://trae-api-cn.mchost.guru/api/ide/v1/text_to_image?prompt=aluminum%20pipes%20in%20factory%20setting&image_size=landscape_4_3"
                alt="工业自动化" />
            </div>
            <h4>工业自动化</h4>
            <p>为工厂自动化系统提供压缩空气、真空、惰性气体等流体输送管道</p>
          </div>
          <div class="application-card">
            <div class="application-image">
              <img
                src="https://trae-api-cn.mchost.guru/api/ide/v1/text_to_image?prompt=aluminum%20pipes%20in%20food%20processing%20plant&image_size=landscape_4_3"
                alt="食品制药" />
            </div>
            <h4>食品制药</h4>
            <p>符合卫生标准，适用于食品加工、制药生产等对清洁要求高的环境</p>
          </div>
          <div class="application-card">
            <div class="application-image">
              <img
                src="https://trae-api-cn.mchost.guru/api/ide/v1/text_to_image?prompt=aluminum%20pipes%20in%20building%20construction&image_size=landscape_4_3"
                alt="建筑暖通" />
            </div>
            <h4>建筑暖通</h4>
            <p>用于中央空调、通风系统的流体输送，美观耐用</p>
          </div>
          <div class="application-card">
            <div class="application-image">
              <img
                src="https://trae-api-cn.mchost.guru/api/ide/v1/text_to_image?prompt=aluminum%20pipes%20in%20renewable%20energy%20facility&image_size=landscape_4_3"
                alt="新能源" />
            </div>
            <h4>新能源</h4>
            <p>为太阳能、风能等新能源设施提供冷却、介质输送等管道系统</p>
          </div>
        </div>
      </div>
    </section>

    <!-- 联系我们 -->
    <section class="contact" id="contact">
      <div class="container">
        <h3>联系我们</h3>
        <div class="contact-content">
          <div class="contact-info">
            <div class="contact-item">
              <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"
                stroke-linecap="round" stroke-linejoin="round">
                <path d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0 1 18 0z"></path>
                <circle cx="12" cy="10" r="3"></circle>
              </svg>
              <span>江苏省苏州市工业园区金属产业园</span>
            </div>
            <div class="contact-item">
              <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"
                stroke-linecap="round" stroke-linejoin="round">
                <path
                  d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72 12.84 12.84 0 0 0 .7 2.81 2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45 12.84 12.84 0 0 0 2.81.7A2 2 0 0 1 22 16.92z">
                </path>
              </svg>
              <span>400-123-4567</span>
            </div>
            <div class="contact-item">
              <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"
                stroke-linecap="round" stroke-linejoin="round">
                <path d="M4 4h16c1.1 0 2 .9 2 2v12c0 1.1-.9 2-2 2H4c-1.1 0-2-.9-2-2V6c0-1.1.9-2 2-2z"></path>
                <polyline points="22,6 12,13 2,6"></polyline>
              </svg>
              <span>info@huaiyu-pipe.com</span>
            </div>
          </div>
          <div class="contact-form">
            <form>
              <input type="text" placeholder="姓名" required />
              <input type="email" placeholder="邮箱" required />
              <input type="tel" placeholder="电话" required />
              <textarea placeholder="留言内容" rows="4" required></textarea>
              <button type="submit" class="btn-primary">提交</button>
            </form>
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
.aluminum-pipe-website {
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

/* 首页横幅 */
.hero {
  background: linear-gradient(135deg, #0066cc 0%, #0099ff 100%);
  color: #fff;
  padding: 120px 0 80px;
  text-align: center;
}

.hero h2 {
  font-size: 48px;
  margin-bottom: 20px;
  font-weight: bold;
}

.hero p {
  font-size: 20px;
  margin-bottom: 30px;
  max-width: 800px;
  margin-left: auto;
  margin-right: auto;
}

.btn-primary {
  background-color: #ff9900;
  color: #fff;
  border: none;
  padding: 15px 30px;
  font-size: 18px;
  border-radius: 5px;
  cursor: pointer;
  transition: background-color 0.3s;
}

.btn-primary:hover {
  background-color: #e68a00;
}

/* 公司简介 */
.about {
  padding: 80px 0;
  background-color: #f9f9f9;
}

.about h3 {
  font-size: 32px;
  text-align: center;
  margin-bottom: 40px;
  color: #333;
}

.about-content {
  display: flex;
  gap: 40px;
  align-items: center;
}

.about-text {
  flex: 1;
}

.about-text p {
  margin-bottom: 20px;
  font-size: 16px;
  color: #666;
}

.about-image {
  flex: 1;
}

.about-image img {
  width: 100%;
  height: auto;
  border-radius: 8px;
}

/* 产品中心 */
.products {
  padding: 80px 0;
}

.products h3 {
  font-size: 32px;
  text-align: center;
  margin-bottom: 40px;
  color: #333;
}

.product-grid {
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(300px, 1fr));
  gap: 30px;
}

.product-card {
  background-color: #fff;
  border-radius: 8px;
  box-shadow: 0 2px 10px rgba(0, 0, 0, 0.1);
  overflow: hidden;
  transition: transform 0.3s, box-shadow 0.3s;
}

.product-card:hover {
  transform: translateY(-5px);
  box-shadow: 0 5px 20px rgba(0, 0, 0, 0.15);
}

.product-image {
  height: 200px;
  overflow: hidden;
}

.product-image img {
  width: 100%;
  height: 100%;
  object-fit: cover;
  transition: transform 0.3s;
}

.product-card:hover .product-image img {
  transform: scale(1.05);
}

.product-card h4 {
  font-size: 20px;
  margin: 20px;
  color: #333;
}

.product-card p {
  margin: 0 20px 20px;
  color: #666;
  font-size: 14px;
}

.btn-secondary {
  background-color: #0066cc;
  color: #fff;
  border: none;
  padding: 10px 20px;
  font-size: 14px;
  border-radius: 5px;
  cursor: pointer;
  margin: 0 20px 20px;
  transition: background-color 0.3s;
}

.btn-secondary:hover {
  background-color: #0052a3;
}

/* 产品优势 */
.advantages {
  padding: 80px 0;
  background-color: #f9f9f9;
}

.advantages h3 {
  font-size: 32px;
  text-align: center;
  margin-bottom: 40px;
  color: #333;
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

/* 应用场景 */
.applications {
  padding: 80px 0;
}

.applications h3 {
  font-size: 32px;
  text-align: center;
  margin-bottom: 40px;
  color: #333;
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
}

.application-card h4 {
  font-size: 18px;
  margin: 20px;
  color: #333;
}

.application-card p {
  margin: 0 20px 20px;
  color: #666;
  font-size: 14px;
}

/* 联系我们 */
.contact {
  padding: 80px 0;
  background-color: #f9f9f9;
}

.contact h3 {
  font-size: 32px;
  text-align: center;
  margin-bottom: 40px;
  color: #333;
}

.contact-content {
  display: flex;
  gap: 40px;
}

.contact-info {
  flex: 1;
}

.contact-item {
  display: flex;
  align-items: center;
  gap: 15px;
  margin-bottom: 20px;
  color: #666;
}

.contact-item svg {
  color: #0066cc;
}

.contact-form {
  flex: 1;
}

.contact-form form {
  display: flex;
  flex-direction: column;
  gap: 15px;
}

.contact-form input,
.contact-form textarea {
  padding: 15px;
  border: 1px solid #ddd;
  border-radius: 5px;
  font-size: 16px;
}

.contact-form input:focus,
.contact-form textarea:focus {
  outline: none;
  border-color: #0066cc;
}

/* 响应式设计 */
@media (max-width: 768px) {
  .hero h2 {
    font-size: 36px;
  }

  .hero p {
    font-size: 18px;
  }

  .about-content {
    flex-direction: column;
  }

  .contact-content {
    flex-direction: column;
  }

  .product-grid,
  .advantage-grid,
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

.aluminum-pipe-website section {
  animation: fadeIn 0.6s ease-out;
}
</style>