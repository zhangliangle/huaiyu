<script setup>
import Navbar from '../components/Navbar.vue'
import Footer from '../components/Footer.vue'
import { ref, computed, onMounted } from 'vue'
import { RouterLink } from 'vue-router'
import { productImages } from '../api/image.js'
import { getLikes, toggleLike } from '../utils/likeStorage.js'

// 爱心数据
const likes = ref({});

// 加载爱心数据
onMounted(async () => {
  likes.value = await getLikes();
});

// 处理爱心点击
const handleLike = async (productId) => {
  const result = await toggleLike(productId);
  likes.value = result.allLikes;
};

const products = ref([
  {
    id: 'rigid',
    name: '刚性铝管',
    description: '包括蓝色铝管、黑色铝管等多种类型，适用于工业自动化、压缩空气系统等领域',
    image: productImages.rigid.main,
    link: '/product/rigid'
  },
  {
    id: 'connectors',
    name: '接头',
    description: '提供各种类型的铝合金管道接头，确保管道系统的连接紧密可靠',
    image: productImages.connectors.main,
    link: '/product/connectors'
  },
  {
    id: 'elbows',
    name: '弯头',
    description: '各种角度的铝合金管道弯头，满足不同安装场景的需求',
    image: productImages.elbows.main,
    link: '/product/elbows'
  },
  {
    id: 'hoses',
    name: '软管',
    description: '柔性铝合金软管，适用于需要弯曲和移动的场景',
    image: productImages.hoses.main,
    link: '/product/hoses'
  },
  {
    id: 'quickConnect',
    name: '快接',
    description: '快接',
    image: productImages.quickConnect.main,
    link: '/product/quickConnect'
  },
  {
    id: 'yjzt',
    name: '异径直通',
    description: '柔性铝合金软管，适用于需要弯曲和移动的场景',
    image: productImages.yjzt.main,
    link: '/product/yjzt'
  },
  {
    id: 'djst',
    name: '等径三通',
    description: '柔性铝合金软管，适用于需要弯曲和移动的场景',
    image: productImages.djst.main,
    link: '/product/djst'
  },
  {
    id: 'extractqi',
    name: '取气',
    description: '柔性铝合金软管，适用于需要弯曲和移动的场景',
    image: productImages.extract.main,
    link: '/product/extractqi'
  },
  {
    id: 'qfa',
    name: '球阀',
    description: '柔性铝合金软管，适用于需要弯曲和移动的场景',
    image: productImages.ballValve.main,
    link: '/product/qfa'
  },
  {
    id: 'dfa',
    name: '蝶阀',
    description: '柔性铝合金软管，适用于需要弯曲和移动的场景',
    image: productImages.diskValve.main,
    link: '/product/dfa'
  },
  {
    id: 'faLan',
    name: '法兰',
    description: '柔性铝合金软管，适用于需要弯曲和移动的场景',
    image: productImages.flange.main,
    link: '/product/faLan'
  },
  {
    id: 'zhijia',
    name: '支架',
    description: '柔性铝合金软管，适用于需要弯曲和移动的场景',
    image: productImages.bracket.main,
    link: '/product/zhijia'
  },
  {
    id: 'other',
    name: '其他配件',
    description: '柔性铝合金软管，适用于需要弯曲和移动的场景',
    image: productImages.other.main,
    link: '/product/other'
  }
])
</script>

<template>
  <div class="products-container">
    <!-- 导航栏 -->
    <Navbar />

    <!-- 页面内容 -->
    <section class="products-content">
      <div class="container">
        <h2>产品中心</h2>
        <p class="section-description">我们提供多种类型的铝合金管道产品，满足不同领域的需求</p>

        <div class="product-grid">
          <div v-for="product in products" :key="product.id" class="product-card">
            <div class="product-image">
              <img :src="product.image" :alt="product.name" />
            </div>
            <h4>{{ product.name }}</h4>
            <p>{{ product.description }}</p>
            <div class="product-actions">
              <RouterLink :to="product.link" class="btn-secondary">查看详情</RouterLink>
              <button 
                class="like-button" 
                @click="handleLike(product.id)"
                :class="{ 'liked': likes[product.id] > 0 }"
              >
                <svg class="heart-icon" viewBox="0 0 24 24" width="18" height="18">
                  <path d="M12 21.35l-1.45-1.32C5.4 15.36 2 12.28 2 8.5 2 5.42 4.42 3 7.5 3c1.74 0 3.41.81 4.5 2.09C13.09 3.81 14.76 3 16.5 3 19.58 3 22 5.42 22 8.5c0 3.78-3.4 6.86-8.55 11.54L12 21.35z"/>
                </svg>
                <span class="like-count">{{ likes[product.id] || 0 }}</span>
              </button>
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
.products-container {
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
.products-content {
  padding: 120px 0 80px;
}

.products-content h2 {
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
  object-fit: contain;
  transition: transform 0.3s;
  background-color: #f5f5f5;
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
  display: inline-block;
  background-color: #0066cc;
  color: #fff;
  border: none;
  padding: 10px 20px;
  font-size: 14px;
  border-radius: 5px;
  cursor: pointer;
  margin: 0 20px 20px;
  transition: background-color 0.3s, transform 0.3s;
  text-decoration: none;
}

.btn-secondary:hover {
  background-color: #0052a3;
  transform: translateY(-2px);
  box-shadow: 0 4px 12px rgba(0, 0, 0, 0.15);
}

/* 响应式设计 */
@media (max-width: 768px) {
  .products-content h2 {
    font-size: 32px;
  }

  .section-description {
    font-size: 16px;
  }

  .product-grid {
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

.products-container section {
  animation: fadeIn 0.6s ease-out;
}

/* 产品操作区域 */
.product-actions {
  display: flex;
  justify-content: space-between;
  align-items: center;
  margin: 0 20px 20px;
}

/* 爱心按钮 */
.like-button {
  display: flex;
  align-items: center;
  gap: 6px;
  background: none;
  border: 1px solid #ddd;
  padding: 8px 12px;
  border-radius: 20px;
  cursor: pointer;
  transition: all 0.3s ease;
  font-size: 14px;
  color: #666;
}

.like-button:hover {
  border-color: #ff4757;
  background-color: rgba(255, 71, 87, 0.05);
  transform: translateY(-2px);
}

.like-button.liked {
  border-color: #ff4757;
  color: #ff4757;
  background-color: rgba(255, 71, 87, 0.1);
}

.heart-icon {
  transition: all 0.3s ease;
  fill: currentColor;
}

.like-button.liked .heart-icon {
  animation: heartBeat 0.6s ease-in-out;
}

.like-count {
  font-weight: 500;
  min-width: 20px;
  text-align: center;
}

/* 爱心动画 */
@keyframes heartBeat {
  0% {
    transform: scale(1);
  }
  25% {
    transform: scale(1.3);
  }
  50% {
    transform: scale(1);
  }
  75% {
    transform: scale(1.2);
  }
  100% {
    transform: scale(1);
  }
}

/* 响应式调整 */
@media (max-width: 480px) {
  .product-actions {
    flex-direction: column;
    align-items: stretch;
    gap: 10px;
  }
  
  .btn-secondary,
  .like-button {
    margin: 0;
    text-align: center;
  }
}
</style>