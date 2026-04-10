<script setup>
import { ref, computed, onMounted } from 'vue'
import { useRoute, useRouter } from 'vue-router'
import Navbar from '../components/Navbar.vue'
import Footer from '../components/Footer.vue'
import { products } from '../api/productList.js'

import { readExcelFromUrl, processExcelData } from '../utils/excelReader.js'

const route = useRoute()
const router = useRouter()

// 获取路由参数中的产品ID
const productId = computed(() => route.params.id)

// 当前产品数据
const currentProduct = ref(null)
// Excel数据
const excelData = ref([])
// 加载状态
const loading = ref(false)
// 错误信息
const error = ref('')
// 放大镜效果相关
const hoveredImage = ref(null)
const magnifierPosition = ref({ x: 0, y: 0 })

// 加载产品数据
onMounted(async () => {
  if (products[productId.value]) {
    currentProduct.value = products[productId.value]
    // 加载Excel数据

    await loadExcelData1()
  } else {
    // 如果产品ID不存在，重定向到产品中心
    router.push('/products')
  }
})

// 分组后的Excel数据
const groupedExcelData = ref({})

// 产品名称映射关系：定义每个产品名称对应的需要显示的分组
const productNameMap = {
  '刚性铝管': ['蓝色铝合金管', '灰色铝合金管'],
  '异径直通': ['异径直通（组合件）', '异径直通（标配件）'],
  '快接': ['等径快接', '等径快接（标配件）'],
  '接头': ['外螺纹接头', '外螺纹接头(标配件）', '内螺纹接头', '内螺纹接头（标配件）', '气动接头', '转换接头（不锈钢）'],
  '弯头': ['异径弯头（组合件）', '异径弯头（标配件）', 'B型弯头（标配件）', 'A型90°弯头（标配件）', 'A型90°弯头'],
  '等径三通': ['B型等径三通（标配件）', 'B型等径三通（组合件）', 'A型等径三通（标配件）', 'A型等径三通'],
  '取气': ['内螺纹取气', '快接取气', '快接取气（标配件）', '90°内螺纹取气', '90°快接取气', '90°快接取气（组合件）'],
  '球阀': ['内外双螺纹球阀', '快接球阀', '快接球阀（标配件）', '内螺纹球阀', '内螺纹球阀（组合件）'],
  '蝶阀': ['涡轮蝶阀', '涡轮蝶阀(组合件）', '碟阀螺丝配件包'],
  '法兰': ['法兰', '法兰（组合件）', '法兰垫片', '法兰螺丝配件包'],
  '软管': ['金属软管(不锈钢）', '法兰（组合件）'],
  '支架': ['T型支架', '重型支架', '伸缩支架', '钢结构T型支架'],
  '其他配件': ['堵头', '双外丝直接（钢喷塑）', '老虎牙', '管夹', 'C型钢', 'C型钢 底座', 'C型钢 直角支撑', '阀门底座', '铁膨胀', '内膨胀', '流向标签', '压力表', '卡簧', '气管快速接口', '手动割刀', '手动凸槽机', '电动凸槽机', '新型自动凸管机', '自动排水器', 'YN60轴向压力表', 'Y100BF耐震不锈钢压力表']
}

// 格式化价格，保留两位小数
function formatPrice(price) {
  if (price === undefined || price === null || price === '') return '-'
  const numPrice = parseFloat(price)
  return isNaN(numPrice) ? '-' : numPrice.toFixed(2)
}

// 计算属性：根据映射关系过滤分组数据
const filteredGroupedData = computed(() => {
  if (!currentProduct.value) return {}

  const productName = currentProduct.value.name
  const result = {}

  // 检查是否有映射关系
  if (productNameMap[productName]) {
    // 使用映射关系中的产品名称
    productNameMap[productName].forEach(mappedName => {
      if (groupedExcelData.value[mappedName]) {
        result[mappedName] = groupedExcelData.value[mappedName]
      }
    })
  } else if (productName && groupedExcelData.value[productName]) {
    // 如果没有映射关系，则使用原始产品名称
    result[productName] = groupedExcelData.value[productName]
  }

  return result
})

async function loadExcelData1() {
  loading.value = true;
  try {
    // 从public文件夹读取Excel文件
    // 注意：price.xlsx需要放在public文件夹根目录
    const data = await readExcelFromUrl('/price-0129.xlsx');

    // 处理数据，将第一行作为表头
    const processedData = processExcelData(data);

    // 将处理后的数据赋值给excelData
    excelData.value = processedData;

    if (data.length > 0) {
      // this.headers = data[0]; // 第一行作为表头
      console.log('表头数据', data[0])
    }

    console.log('Excel原始数据:', data);
    console.log('处理后的数据:', processedData);

    // 根据产品名称分组数据
    const groupedData = {}
    processedData.forEach(item => {
      // 假设产品名称字段为'name'，根据实际Excel表头调整
      const productName = item.name || '产品名称'
      if (!groupedData[productName]) {
        groupedData[productName] = []
      }
      groupedData[productName].push(item)
    })

    groupedExcelData.value = groupedData
    console.log('分组后的数据:', groupedData);

    // this.$message.success(`成功加载 ${this.processedData.length} 条数据`);
  } catch (error) {
    console.error('加载Excel数据失败:', error);
    error.value = '加载Excel数据失败: ' + error.message;
    // this.$message.error('加载Excel数据失败');
  } finally {
    loading.value = false;
  }
}

// 放大镜事件处理函数
function handleMouseEnter(subProductId) {
  hoveredImage.value = subProductId;
}

function handleMouseLeave() {
  hoveredImage.value = null;
}

function handleMouseMove(event, subProductId) {
  if (hoveredImage.value === subProductId) {
    const container = event.currentTarget;
    const rect = container.getBoundingClientRect();
    const x = event.clientX - rect.left;
    const y = event.clientY - rect.top;
    // 确保放大镜不会超出容器边界
    const clampedX = Math.max(40, Math.min(x, rect.width - 40));
    const clampedY = Math.max(40, Math.min(y, rect.height - 40));
    magnifierPosition.value = { x: clampedX, y: clampedY };
  }
}
</script>

<template>
  <div class="product-detail">
    <!-- 导航栏 -->
    <Navbar />

    <!-- 面包屑导航 -->
    <section class="breadcrumb" v-if="currentProduct">
      <div class="container">
        <a href="/">首页</a> &gt;
        <a href="/products">产品中心</a> &gt;
        <span>{{ currentProduct.name }}</span>
      </div>
    </section>

    <!-- 产品详情内容 -->
    <section class="product-content" v-if="currentProduct">
      <div class="container">
        <!-- 子产品列表 -->
        <div class="sub-products" v-if="currentProduct.subProducts && currentProduct.subProducts.length > 0">
          <h3>产品系列</h3>
          <div class="sub-product-grid">
            <div class="sub-product-card" v-for="subProduct in currentProduct.subProducts" :key="subProduct.id">
              <div class="sub-product-image">
                <div class="image-container" @mouseenter="handleMouseEnter(subProduct.id)"
                  @mouseleave="handleMouseLeave" @mousemove="handleMouseMove($event, subProduct.id)">
                  <img :src="subProduct.image" :alt="subProduct.name" />
                  <div class="magnifier-rect" v-if="hoveredImage === subProduct.id" :style="{
                    left: `${magnifierPosition.x - 40}px`,
                    top: `${magnifierPosition.y - 40}px`
                  }"></div>
                </div>
                <div class="magnifier-preview" v-if="hoveredImage === subProduct.id" :style="{
                  backgroundImage: `url(${subProduct.image})`,
                  backgroundPosition: `-${magnifierPosition.x * 2 - 50}px -${magnifierPosition.y * 2 - 50}px`
                }"></div>
              </div>
              <h4>{{ subProduct.name }}</h4>
              <p>{{ subProduct.description }}</p>
            </div>
          </div>
        </div>

        <div class="product-main">
          <div class="product-info">
            <h2>{{ currentProduct.name }}</h2>
            <p class="product-code">产品编号：{{ productId }}</p>
            <div class="product-description">
              <h3>产品描述</h3>
              <p>{{ currentProduct.description }}</p>
            </div>
            <div class="product-features">
              <h3>产品特点</h3>
              <ul>
                <li v-for="(feature, index) in currentProduct.features" :key="index">{{ feature }}</li>
              </ul>
            </div>
            <div class="product-actions">
              <button class="btn-primary">立即咨询</button>
              <!-- <button class="btn-secondary">获取报价</button> -->
            </div>
          </div>
        </div>

        <!-- 产品规格参数 -->
        <div class="product-specs">
          <h3>规格参数</h3>
          <!-- 加载状态 -->
          <div v-if="loading" class="loading-state">
            <p>正在加载价格表数据...</p>
          </div>
          <!-- 错误信息 -->
          <div v-else-if="error" class="error-state">
            <p>{{ error }}</p>
          </div>
          <!-- 表格数据 -->
          <div v-else class="grouped-specs">
            <!-- 分组显示 -->
            <div v-for="(groupItems, productName) in filteredGroupedData" :key="productName" class="specs-group">
              <h4 class="group-title">{{ productName }}</h4>

              <!-- 桌面端表格展示 -->
              <div class="desktop-view">
                <table class="specs-table">
                  <thead>
                    <tr>
                      <th>编号</th>
                      <th>产品名称</th>
                      <th>规格/型号</th>
                      <th>单位</th>
                      <th>标准价</th>
                      <th>售价</th>
                    </tr>
                  </thead>
                  <tbody>
                    <tr v-for="(spec, index) in groupItems" :key="index">
                      <td>{{ spec.number || '-' }}</td>
                      <td>{{ spec.name || '-' }}</td>
                      <td>{{ spec.model || '-' }}</td>
                      <td>{{ spec.unit || '-' }}</td>
                      <td>{{ formatPrice(spec.standardPrice) }}</td>
                      <td>{{ formatPrice(spec.price) }}</td>
                    </tr>
                  </tbody>
                </table>
              </div>

              <!-- 手机端卡片展示 -->
              <div class="mobile-view">
                <div v-for="(spec, index) in groupItems" :key="index" class="specs-card">
                  <div class="specs-card-item">
                    <span class="specs-card-label">编号:</span>
                    <span class="specs-card-value">{{ spec.number || '-' }}</span>
                  </div>
                  <div class="specs-card-item">
                    <span class="specs-card-label">产品名称:</span>
                    <span class="specs-card-value">{{ spec.name || '-' }}</span>
                  </div>
                  <div class="specs-card-item">
                    <span class="specs-card-label">规格/型号:</span>
                    <span class="specs-card-value">{{ spec.model || '-' }}</span>
                  </div>
                  <div class="specs-card-item">
                    <span class="specs-card-label">单位:</span>
                    <span class="specs-card-value">{{ spec.unit || '-' }}</span>
                  </div>
                  <div class="specs-card-item">
                    <span class="specs-card-label">标准价:</span>
                    <span class="specs-card-value">{{ formatPrice(spec.standardPrice) }}</span>
                  </div>
                  <div class="specs-card-item">
                    <span class="specs-card-label">售价:</span>
                    <span class="specs-card-value">{{ formatPrice(spec.price) }}</span>
                  </div>
                </div>
              </div>
            </div>
            <!-- 无数据状态 -->
            <div v-if="Object.keys(filteredGroupedData).length === 0" class="no-data">
              <p>暂无规格数据</p>
            </div>
          </div>
        </div>

        <!-- 产品应用 -->
        <!-- <div class="product-applications">
          <h3>应用场景</h3>
          <div class="application-cards">
            <div class="application-card" v-for="(app, index) in currentProduct.applications" :key="index">
              <img :src="app.image" :alt="app.name" />
              <h4>{{ app.name }}</h4>
              <p>{{ app.description }}</p>
            </div>
          </div>
        </div> -->

        <!-- 常见问题 -->
        <div class="product-faq">
          <h3>常见问题</h3>
          <div class="faq-list">
            <div class="faq-item" v-for="(faq, index) in currentProduct.faq" :key="index">
              <h4>{{ faq.question }}</h4>
              <p>{{ faq.answer }}</p>
            </div>
          </div>
        </div>
      </div>
    </section>

    <!-- 联系我们 -->
    <section class="contact-section">
      <div class="container">
        <h3>联系我们</h3>
        <p>如果您对我们的产品有任何疑问，欢迎随时联系我们</p>
        <div class="contact-info">
          <div class="contact-item">
            <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"
              stroke-linecap="round" stroke-linejoin="round">
              <path
                d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72 12.84 12.84 0 0 0 .7 2.81 2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45 12.84 12.84 0 0 0 2.81.7A2 2 0 0 1 22 16.92z">
              </path>
            </svg>
            <span>13035007585</span>
          </div>
          <div class="contact-item">
            <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"
              stroke-linecap="round" stroke-linejoin="round">
              <path d="M4 4h16c1.1 0 2 .9 2 2v12c0 1.1-.9 2-2 2H4c-1.1 0-2-.9-2-2V6c0-1.1.9-2 2-2z"></path>
              <polyline points="22,6 12,13 2,6"></polyline>
            </svg>
            <span>447358575@qq.com</span>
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
.product-detail {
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

/* 面包屑导航 */
.breadcrumb {
  margin-top: 80px;
  padding: 20px 0;
  background-color: #f5f5f5;
  font-size: 14px;
}

.breadcrumb a {
  color: #0066cc;
  text-decoration: none;
}

.breadcrumb a:hover {
  text-decoration: underline;
}

/* 产品详情内容 */
.product-content {
  padding: 40px 0;
}

/* 子产品列表 */
.sub-products {
  margin-bottom: 60px;
}

.sub-products h3 {
  font-size: 24px;
  margin-bottom: 30px;
  color: #333;
}

.sub-product-grid {
  display: flex;
  flex-wrap: wrap;
  gap: 20px;
}

.sub-product-card {
  flex: 0 0 300px;
  max-width: 300px;
  background-color: #f9f9f9;
  padding: 20px;
  border-radius: 8px;
  box-shadow: 0 2px 8px rgba(0, 0, 0, 0.1);
  transition: transform 0.3s, box-shadow 0.3s;
  text-align: center;
}

.sub-product-card:hover {
  transform: translateY(-5px);
  box-shadow: 0 4px 16px rgba(0, 0, 0, 0.15);
}

.sub-product-image {
  margin-bottom: 15px;
  height: 150px;
  display: flex;
  align-items: center;
  justify-content: center;
  border-radius: 4px;
  background-color: #fff;
  position: relative;
}

.image-container {
  position: relative;
  width: 100%;
  height: 100%;
  display: flex;
  align-items: center;
  justify-content: center;
}

.image-container img {
  width: 100%;
  height: 100%;
  object-fit: contain;
  transition: transform 0.3s;
}

.magnifier-rect {
  position: absolute;
  width: 80px;
  height: 80px;
  border: 2px solid #0066cc;
  background-color: rgba(255, 255, 255, 0.2);
  pointer-events: none;
  z-index: 10;
}

.magnifier-preview {
  position: absolute;
  top: 0;
  right: 0;
  width: 100%;
  height: 100%;
  border: 1px solid #e0e0e0;
  background-color: #fff;
  box-shadow: 0 0 10px rgba(0, 0, 0, 0.1);
  background-size: 200% 200%;
  background-repeat: no-repeat;
  z-index: 20;
  pointer-events: none;
}

.sub-product-card {
  flex: 0 0 300px;
  max-width: 300px;
  background-color: #f9f9f9;
  padding: 20px;
  border-radius: 8px;
  box-shadow: 0 2px 8px rgba(0, 0, 0, 0.1);
  transition: transform 0.3s, box-shadow 0.3s;
  text-align: center;
  position: relative;
  overflow: visible;
}

.sub-product-card:hover .sub-product-image img {
  transform: scale(1.05);
}

.sub-product-card h4 {
  font-size: 18px;
  margin-bottom: 10px;
  color: #333;
}

.sub-product-card p {
  color: #666;
  margin-bottom: 15px;
  font-size: 14px;
  line-height: 1.6;
}

.sub-product-price {
  font-size: 20px;
  font-weight: bold;
  color: #ff6600;
  margin-bottom: 15px;
}

.sub-product-card .btn-secondary {
  margin: 0;
  font-size: 14px;
  padding: 8px 16px;
}

.product-main {
  margin-bottom: 80px;
  padding: 40px;
  background-color: #f9f9f9;
  border-radius: 12px;
  box-shadow: 0 4px 16px rgba(0, 0, 0, 0.08);
}

.product-info {
  width: 100%;
  text-align: center;
}

.product-info h2 {
  font-size: 36px;
  margin-bottom: 15px;
  color: #333;
  font-weight: 600;
}

.product-code {
  color: #666;
  margin-bottom: 30px;
  font-size: 16px;
  letter-spacing: 1px;
}

.product-description h3,
.product-features h3 {
  font-size: 24px;
  margin-bottom: 20px;
  color: #333;
  font-weight: 500;
  position: relative;
  display: inline-block;
  padding-bottom: 10px;
}

.product-description h3:after,
.product-features h3:after {
  content: '';
  position: absolute;
  bottom: 0;
  left: 50%;
  transform: translateX(-50%);
  width: 80px;
  height: 3px;
  background-color: #0066cc;
  border-radius: 2px;
}

.product-description {
  margin-bottom: 50px;
  max-width: 800px;
  margin-left: auto;
  margin-right: auto;
}

.product-description p {
  color: #666;
  margin-bottom: 0;
  line-height: 1.8;
  font-size: 16px;
}

.product-features {
  margin-bottom: 50px;
  max-width: 800px;
  margin-left: auto;
  margin-right: auto;
}

.product-features ul {
  list-style: none;
  padding: 0;
  text-align: left;
}

.product-features li {
  padding: 15px 0;
  padding-left: 30px;
  position: relative;
  color: #666;
  font-size: 16px;
  transition: all 0.3s ease;
}

.product-features li:hover {
  color: #0066cc;
  padding-left: 35px;
}

.product-features li:before {
  content: "✓";
  color: #0066cc;
  font-size: 18px;
  font-weight: bold;
  position: absolute;
  left: 0;
  top: 15px;
}

.product-actions {
  margin-top: 0;
  display: flex;
  justify-content: center;
  gap: 30px;
}

.btn-primary {
  background-color: #0066cc;
  color: #fff;
  border: none;
  padding: 16px 32px;
  font-size: 18px;
  font-weight: 500;
  border-radius: 8px;
  cursor: pointer;
  transition: all 0.3s ease;
  box-shadow: 0 4px 12px rgba(0, 102, 204, 0.3);
}

.btn-primary:hover {
  background-color: #0052a3;
  transform: translateY(-2px);
  box-shadow: 0 6px 16px rgba(0, 102, 204, 0.4);
}

.btn-secondary {
  background-color: #f8f9fa;
  color: #0066cc;
  border: 2px solid #0066cc;
  padding: 16px 32px;
  font-size: 18px;
  font-weight: 500;
  border-radius: 8px;
  cursor: pointer;
  transition: all 0.3s ease;
}



/* 产品规格参数 */
.product-specs {
  margin-bottom: 80px;
  padding: 40px;
  background-color: #f9f9f9;
  border-radius: 12px;
  box-shadow: 0 4px 16px rgba(0, 0, 0, 0.08);
}

.product-specs h3 {
  font-size: 28px;
  margin-bottom: 30px;
  color: #333;
  font-weight: 600;
  text-align: center;
  position: relative;
  padding-bottom: 15px;
}

.product-specs h3:after {
  content: '';
  position: absolute;
  bottom: 0;
  left: 50%;
  transform: translateX(-50%);
  width: 100px;
  height: 4px;
  background-color: #0066cc;
  border-radius: 2px;
}

.specs-table {
  width: 100%;
  border-collapse: collapse;
  background-color: #fff;
  border-radius: 8px;
  overflow: hidden;
  box-shadow: 0 2px 10px rgba(0, 0, 0, 0.05);
}

.specs-table th,
.specs-table td {
  padding: 18px 20px;
  text-align: left;
  border-bottom: 1px solid #eee;
  white-space: nowrap;
  overflow: hidden;
  text-overflow: ellipsis;
}

/* 为表格列设置固定宽度 */
.specs-table th:nth-child(1),
.specs-table td:nth-child(1) {
  width: 100px;
}

.specs-table th:nth-child(2),
.specs-table td:nth-child(2) {
  width: 180px;
}

.specs-table th:nth-child(3),
.specs-table td:nth-child(3) {
  width: 200px;
}

.specs-table th:nth-child(4),
.specs-table td:nth-child(4) {
  width: 80px;
}

.specs-table th:nth-child(5),
.specs-table td:nth-child(5) {
  width: 120px;
}

.specs-table th:nth-child(6),
.specs-table td:nth-child(6) {
  width: 120px;
}

.specs-table th {
  background-color: #0066cc;
  font-weight: 600;
  color: #fff;
  font-size: 16px;
  text-transform: uppercase;
  letter-spacing: 1px;
}

.specs-table tr:hover {
  background-color: #f8f9ff;
}

.specs-table tr:last-child td {
  border-bottom: none;
}

/* 加载状态 */
.loading-state {
  text-align: center;
  padding: 60px 20px;
  background-color: #f9f9f9;
  border-radius: 8px;
  margin-top: 20px;
}

.loading-state p {
  color: #0066cc;
  font-size: 16px;
  font-weight: 500;
}

/* 错误状态 */
.error-state {
  text-align: center;
  padding: 60px 20px;
  background-color: #fff3f3;
  border-radius: 8px;
  margin-top: 20px;
  border: 1px solid #ffdddd;
}

.error-state p {
  color: #ff4444;
  font-size: 16px;
  font-weight: 500;
}

/* 无数据状态 */
.no-data {
  text-align: center;
  padding: 60px 20px;
  color: #999;
  font-size: 16px;
}

/* 分组规格样式 */
.grouped-specs {
  margin-top: 20px;
}

.specs-group {
  margin-bottom: 40px;
  border-radius: 8px;
  overflow: hidden;
  box-shadow: 0 2px 10px rgba(0, 0, 0, 0.05);
}

.group-title {
  background-color: #f0f7ff;
  color: #0066cc;
  font-size: 18px;
  font-weight: 600;
  padding: 15px 20px;
  margin: 0;
  border-bottom: 1px solid #e0e0e0;
}

/* 响应式显示控制 */
.desktop-view {
  display: block;
}

.mobile-view {
  display: none;
}

/* 手机端卡片式布局 */
.specs-card {
  background-color: #fff;
  border: 1px solid #e0e0e0;
  border-radius: 8px;
  padding: 16px;
  margin-bottom: 16px;
  box-shadow: 0 2px 4px rgba(0, 0, 0, 0.05);
}

.specs-card-item {
  display: flex;
  margin-bottom: 12px;
  align-items: flex-start;
}

.specs-card-label {
  font-weight: 600;
  color: #333;
  min-width: 80px;
  flex-shrink: 0;
}

.specs-card-value {
  color: #666;
  flex: 1;
  word-break: break-word;
}

/* 响应式设计 - 表格 */
@media (max-width: 768px) {

  /* 显示手机端布局，隐藏桌面端布局 */
  .desktop-view {
    display: none;
  }

  .mobile-view {
    display: block;
  }

  /* 为分组标题添加响应式样式 */
  .group-title {
    font-size: 16px;
    padding: 12px 15px;
  }

  /* 为分组容器添加响应式样式 */
  .specs-group {
    margin-bottom: 30px;
  }

  /* 调整手机端卡片样式 */
  .specs-card {
    padding: 10px;
    margin-bottom: 10px;
    margin-left: -15px;
    margin-right: -15px;
    border-radius: 4px;
  }

  .specs-card-item {
    margin-bottom: 6px;
    padding: 0 2px;
  }

  .specs-card-label {
    min-width: 60px;
    font-size: 13px;
  }

  .specs-card-value {
    font-size: 13px;
    flex: 1;
  }

  /* 调整分组容器边距 */
  .specs-group {
    margin-bottom: 20px;
    padding: 0 15px;
  }

  /* 调整分组标题边距 */
  .group-title {
    padding: 10px 15px;
    margin: 0 -15px 10px;
    font-size: 15px;
  }

  .product-specs {
    padding: 10px;
  }
}

/* 产品应用 */
.product-applications {
  margin-bottom: 80px;
}

.product-applications h3 {
  font-size: 28px;
  margin-bottom: 40px;
  color: #333;
  font-weight: 600;
  text-align: center;
  position: relative;
  padding-bottom: 15px;
}

.product-applications h3:after {
  content: '';
  position: absolute;
  bottom: 0;
  left: 50%;
  transform: translateX(-50%);
  width: 100px;
  height: 4px;
  background-color: #0066cc;
  border-radius: 2px;
}

.application-cards {
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(320px, 1fr));
  gap: 30px;
}

.application-card {
  border-radius: 12px;
  overflow: hidden;
  box-shadow: 0 4px 16px rgba(0, 0, 0, 0.1);
  transition: all 0.3s ease;
  background-color: #fff;
}

.application-card:hover {
  transform: translateY(-10px);
  box-shadow: 0 8px 24px rgba(0, 0, 0, 0.15);
}

.application-card img {
  width: 100%;
  height: 220px;
  object-fit: cover;
  transition: transform 0.3s ease;
}

.application-card:hover img {
  transform: scale(1.05);
}

.application-card h4 {
  font-size: 20px;
  margin: 25px 20px 15px;
  color: #333;
  font-weight: 500;
}

.application-card p {
  margin: 0 20px 25px;
  color: #666;
  font-size: 15px;
  line-height: 1.7;
}

/* 常见问题 */
.product-faq {
  margin-bottom: 80px;
  padding: 40px;
  background-color: #f9f9f9;
  border-radius: 12px;
  box-shadow: 0 4px 16px rgba(0, 0, 0, 0.08);
}

.product-faq h3 {
  font-size: 28px;
  margin-bottom: 40px;
  color: #333;
  font-weight: 600;
  text-align: center;
  position: relative;
  padding-bottom: 15px;
}

.product-faq h3:after {
  content: '';
  position: absolute;
  bottom: 0;
  left: 50%;
  transform: translateX(-50%);
  width: 100px;
  height: 4px;
  background-color: #0066cc;
  border-radius: 2px;
}

.faq-list {
  display: grid;
  gap: 25px;
  max-width: 800px;
  margin: 0 auto;
}

.faq-item {
  background-color: #fff;
  padding: 30px;
  border-radius: 12px;
  box-shadow: 0 2px 10px rgba(0, 0, 0, 0.05);
  transition: all 0.3s ease;
}

.faq-item:hover {
  transform: translateY(-5px);
  box-shadow: 0 6px 16px rgba(0, 0, 0, 0.1);
}

.faq-item h4 {
  font-size: 18px;
  margin-bottom: 15px;
  color: #333;
  font-weight: 500;
  position: relative;
  padding-left: 25px;
}

.faq-item h4:before {
  content: 'Q:';
  position: absolute;
  left: 0;
  top: 0;
  color: #0066cc;
  font-weight: bold;
}

.faq-item p {
  color: #666;
  font-size: 16px;
  line-height: 1.7;
  position: relative;
  padding-left: 25px;
}

.faq-item p:before {
  content: 'A:';
  position: absolute;
  left: 0;
  top: 0;
  color: #0066cc;
  font-weight: bold;
}

/* 联系我们 */
.contact-section {
  background-color: #0066cc;
  padding: 80px 0;
  text-align: center;
  color: #fff;
  border-radius: 12px;
  margin: 0 20px 80px;
}

.contact-section h3 {
  font-size: 28px;
  margin-bottom: 25px;
  color: #fff;
  font-weight: 600;
}

.contact-section p {
  color: rgba(255, 255, 255, 0.9);
  margin-bottom: 50px;
  font-size: 18px;
  max-width: 600px;
  margin-left: auto;
  margin-right: auto;
}

.contact-info {
  display: flex;
  justify-content: center;
  gap: 60px;
  flex-wrap: wrap;
}

.contact-item {
  display: flex;
  align-items: center;
  gap: 15px;
  color: rgba(255, 255, 255, 0.9);
  font-size: 18px;
  transition: all 0.3s ease;
  padding: 15px 30px;
  background-color: rgba(255, 255, 255, 0.1);
  border-radius: 8px;
}

.contact-item:hover {
  background-color: rgba(255, 255, 255, 0.2);
  transform: translateY(-5px);
}

.contact-item svg {
  color: #fff;
  font-size: 24px;
}

/* 响应式设计 */
@media (max-width: 768px) {
  .sub-product-grid {
    justify-content: center;
  }

  .product-main {
    flex-direction: column;
  }

  .thumbnail-images {
    justify-content: center;
  }

  .contact-info {
    flex-direction: column;
    align-items: center;
    gap: 20px;
  }

  .application-cards {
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

.product-detail section {
  animation: fadeIn 0.6s ease-out;
}

/* 图片悬停效果 */
.main-image img {
  transition: transform 0.3s;
}

.main-image img:hover {
  transform: scale(1.02);
}

/* 按钮悬停效果增强 */
.btn-primary:hover,
.btn-secondary:hover {
  transform: translateY(-2px);
  box-shadow: 0 4px 12px rgba(0, 0, 0, 0.15);
}
</style>