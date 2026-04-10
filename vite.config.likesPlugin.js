import { readFileSync, writeFileSync, existsSync } from 'fs';
import { resolve } from 'path';

const DATA_FILE = resolve(__dirname, '../data/productLikes.json');

function readLikesData() {
  try {
    if (!existsSync(DATA_FILE)) {
      return { product_likes: {} };
    }
    const data = readFileSync(DATA_FILE, 'utf-8');
    return JSON.parse(data);
  } catch (error) {
    console.error('读取爱心数据失败:', error);
    return { product_likes: {} };
  }
}

function writeLikesData(data) {
  try {
    writeFileSync(DATA_FILE, JSON.stringify(data, null, 2), 'utf-8');
    return true;
  } catch (error) {
    console.error('写入爱心数据失败:', error);
    return false;
  }
}

export default function productLikesPlugin() {
  return {
    name: 'vite-plugin-product-likes',
    
    configureServer(server) {
      server.middlewares.use(async (req, res, next) => {
        if (req.url === '/api/likes' && req.method === 'GET') {
          res.setHeader('Content-Type', 'application/json');
          res.setHeader('Access-Control-Allow-Origin', '*');
          res.setHeader('Access-Control-Allow-Methods', 'GET, POST, OPTIONS');
          res.setHeader('Access-Control-Allow-Headers', 'Content-Type');
          
          const data = readLikesData();
          res.end(JSON.stringify(data));
          return;
        }
        
        if (req.url === '/api/likes' && req.method === 'POST') {
          res.setHeader('Content-Type', 'application/json');
          res.setHeader('Access-Control-Allow-Origin', '*');
          res.setHeader('Access-Control-Allow-Methods', 'GET, POST, OPTIONS');
          res.setHeader('Access-Control-Allow-Headers', 'Content-Type');
          
          let body = '';
          req.on('data', chunk => {
            body += chunk.toString();
          });
          
          req.on('end', () => {
            try {
              const { productId, action } = JSON.parse(body);
              const data = readLikesData();
              
              if (!data.product_likes) {
                data.product_likes = {};
              }
              
              if (action === 'toggle') {
                if (data.product_likes[productId]) {
                  data.product_likes[productId]--;
                  if (data.product_likes[productId] < 0) {
                    data.product_likes[productId] = 0;
                  }
                } else {
                  data.product_likes[productId] = 1;
                }
              } else if (action === 'get') {
              }
              
              writeLikesData(data);
              res.end(JSON.stringify({
                success: true,
                likes: data.product_likes[productId] || 0,
                allLikes: data.product_likes
              }));
            } catch (error) {
              res.statusCode = 400;
              res.end(JSON.stringify({ success: false, error: error.message }));
            }
          });
          return;
        }
        
        next();
      });
    }
  };
}
