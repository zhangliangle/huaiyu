// 本地存储管理工具 - 用于管理产品爱心数据（通过 Vite 开发服务器 API）

const API_BASE = '/api';

/**
 * 获取所有产品的爱心数据
 * @returns {Promise<Object>} 产品爱心数据对象
 */
export async function getLikes() {
  try {
    const response = await fetch(`${API_BASE}/likes`);
    const data = await response.json();
    return data.product_likes || {};
  } catch (error) {
    console.error('获取爱心数据失败:', error);
    return {};
  }
}

/**
 * 获取指定产品的爱心数量
 * @param {string} productId 产品ID
 * @returns {Promise<number>} 爱心数量
 */
export async function getProductLikes(productId) {
  const likes = await getLikes();
  return likes[productId] || 0;
}

/**
 * 切换产品的爱心状态
 * @param {string} productId 产品ID
 * @returns {Promise<Object>} 包含新的爱心数量和是否点赞的对象
 */
export async function toggleLike(productId) {
  try {
    const response = await fetch(`${API_BASE}/likes`, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json'
      },
      body: JSON.stringify({
        productId,
        action: 'toggle'
      })
    });
    
    const data = await response.json();
    
    return {
      likes: data.likes || 0,
      isLiked: data.likes > 0,
      allLikes: data.allLikes || {}
    };
  } catch (error) {
    console.error('切换爱心状态失败:', error);
    return {
      likes: 0,
      isLiked: false,
      allLikes: {}
    };
  }
}

/**
 * 批量获取多个产品的爱心数据
 * @param {string[]} productIds 产品ID数组
 * @returns {Promise<Object>} 产品ID到爱心数量的映射
 */
export async function getProductsLikes(productIds) {
  const allLikes = await getLikes();
  const result = {};
  
  productIds.forEach(productId => {
    result[productId] = allLikes[productId] || 0;
  });
  
  return result;
}
