<script setup>
import { RouterLink } from 'vue-router'
</script>

<template>
  <footer class="footer">
    <div class="container">
      <div class="footer-content">
        <div class="footer-logo">
          <h2>宿州淮宇节能科技有限公司</h2>
          <p>专业的铝合金管道解决方案提供商</p>
        </div>
        <div class="footer-links">
          <h3>快速链接</h3>
          <ul>
            <li>
              <RouterLink to="/">首页</RouterLink>
            </li>
            <li>
              <RouterLink to="/products">产品中心</RouterLink>
            </li>
            <li>
              <RouterLink to="/advantages">产品优势</RouterLink>
            </li>
            <li>
              <RouterLink to="/applications">应用场景</RouterLink>
            </li>
            <li>
              <RouterLink to="/about">关于我们</RouterLink>
            </li>
            <li>
              <RouterLink to="/contact">联系我们</RouterLink>
            </li>
          </ul>
        </div>
        <div class="footer-contact">
          <h3>联系我们</h3>
          <p>安徽省宿州市萧县龙城镇生态大道</p>
          <p>电话: 13035007585</p>
          <p>邮箱: 447358575@qq.com</p>
        </div>
      </div>
      <div class="footer-bottom">
        <p>&copy; {{ new Date().getFullYear() }} 宿州淮宇节能科技有限公司. 保留所有权利.</p>
      </div>
    </div>
  </footer>
</template>

<style scoped>
.footer {
  background-color: #333;
  color: #fff;
  padding: 40px 0 20px;
  margin-top: 40px;
}

.footer .container {
  max-width: 1200px;
  margin: 0 auto;
  padding: 0 20px;
}

.footer-content {
  display: flex;
  flex-wrap: wrap;
  justify-content: space-between;
  margin-bottom: 30px;
}

.footer-logo {
  flex: 0 0 250px;
  margin-bottom: 20px;
}

.footer-logo h2 {
  font-size: 20px;
  margin-bottom: 10px;
}

.footer-logo p {
  font-size: 14px;
  color: #ccc;
  margin: 0;
}

.footer-links {
  flex: 0 0 150px;
  margin-bottom: 20px;
}

.footer-links h3 {
  font-size: 16px;
  margin-bottom: 15px;
  color: #fff;
}

.footer-links ul {
  list-style: none;
  padding: 0;
  margin: 0;
}

.footer-links li {
  margin-bottom: 10px;
}

.footer-links RouterLink {
  color: #ccc;
  text-decoration: none;
  transition: color 0.3s;
}

.footer-links RouterLink:hover {
  color: #fff;
}

.footer-contact {
  flex: 0 0 200px;
  margin-bottom: 20px;
}

.footer-contact h3 {
  font-size: 16px;
  margin-bottom: 15px;
  color: #fff;
}

.footer-contact p {
  margin: 0 0 10px 0;
  color: #ccc;
  font-size: 14px;
}

.footer-bottom {
  border-top: 1px solid #444;
  padding-top: 20px;
  text-align: center;
  font-size: 14px;
  color: #ccc;
}

/* 响应式设计 */
@media (max-width: 768px) {
  .footer-content {
    flex-direction: column;
  }

  .footer-logo,
  .footer-links,
  .footer-contact {
    flex: 0 0 100%;
  }
}
</style>