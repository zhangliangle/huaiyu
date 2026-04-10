<script setup>
import Navbar from '../components/Navbar.vue'
import Footer from '../components/Footer.vue'
</script>

<template>
  <div class="contact-container">
    <!-- 导航栏 -->
    <Navbar />

    <!-- 联系我们内容 -->
    <section class="contact-content">
      <div class="container">
        <h2>联系我们</h2>
        <div class="contact-info">
          <div class="contact-item">
            <h3>公司地址</h3>
            <p>安徽省宿州市萧县龙城镇生态大道</p>
          </div>
          <div class="contact-item">
            <h3>联系电话</h3>
            <p>13035007585</p>
          </div>
          <div class="contact-item">
            <h3>电子邮箱</h3>
            <p>447358575@qq.com</p>
          </div>
          <div class="contact-item">
            <h3>工作时间</h3>
            <p>周一至周五: 9:00 - 18:00</p>
          </div>
        </div>
        <div class="contact-form">
          <h3>发送消息</h3>
          <form>
            <div class="form-group">
              <label for="name">姓名</label>
              <input type="text" id="name" name="name" required>
            </div>
            <div class="form-group">
              <label for="email">电子邮箱</label>
              <input type="email" id="email" name="email" required>
            </div>
            <div class="form-group">
              <label for="subject">主题</label>
              <input type="text" id="subject" name="subject" required>
            </div>
            <div class="form-group">
              <label for="message">消息</label>
              <textarea id="message" name="message" rows="5" required></textarea>
            </div>
            <button type="submit" class="btn-submit">发送</button>
          </form>
        </div>
      </div>
    </section>

    <!-- 页脚 -->
    <Footer />
  </div>
</template>

<style scoped>
.contact-container {
  font-family: Arial, sans-serif;
  min-height: 100vh;
  display: flex;
  flex-direction: column;
}

/* 联系我们内容样式 */
.contact-content {
  flex: 1;
  padding: 40px 0;
  background-color: #f9f9f9;
}

.container {
  max-width: 1200px;
  margin: 0 auto;
  padding: 0 20px;
}

.contact-content h2 {
  text-align: center;
  font-size: 32px;
  margin-bottom: 40px;
  color: #333;
}

.contact-info {
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(250px, 1fr));
  gap: 30px;
  margin-bottom: 60px;
}

.contact-item {
  background-color: #fff;
  padding: 30px;
  border-radius: 8px;
  box-shadow: 0 2px 10px rgba(0, 0, 0, 0.1);
  text-align: center;
}

.contact-item h3 {
  font-size: 18px;
  margin-bottom: 15px;
  color: #333;
}

.contact-item p {
  color: #666;
  margin: 0;
}

.contact-form {
  background-color: #fff;
  padding: 40px;
  border-radius: 8px;
  box-shadow: 0 2px 10px rgba(0, 0, 0, 0.1);
  max-width: 800px;
  margin: 0 auto;
}

.contact-form h3 {
  font-size: 24px;
  margin-bottom: 30px;
  color: #333;
  text-align: center;
}

.form-group {
  margin-bottom: 20px;
}

.form-group label {
  display: block;
  margin-bottom: 8px;
  color: #333;
  font-weight: 500;
}

.form-group input,
.form-group textarea {
  width: 100%;
  padding: 12px;
  border: 1px solid #ddd;
  border-radius: 4px;
  font-size: 16px;
  box-sizing: border-box;
}

.form-group textarea {
  resize: vertical;
  min-height: 150px;
}

.btn-submit {
  display: block;
  width: 100%;
  padding: 15px;
  background-color: #007bff;
  color: #fff;
  border: none;
  border-radius: 4px;
  font-size: 16px;
  font-weight: 500;
  cursor: pointer;
  transition: background-color 0.3s;
}

.btn-submit:hover {
  background-color: #0056b3;
}

/* 响应式设计 */
@media (max-width: 768px) {
  .contact-content {
    padding: 20px 0;
  }

  .contact-content h2 {
    font-size: 32px;
    margin-bottom: 20px;
  }

  .contact-item {
    padding: 20px;
  }

  .contact-form {
    padding: 20px;
  }
}

@media (max-width: 480px) {
  .contact-content h2 {
    font-size: 20px;
  }

  .contact-form h3 {
    font-size: 20px;
  }
}
</style>