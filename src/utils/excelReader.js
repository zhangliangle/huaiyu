// src/utils/excelReader.js
import * as XLSX from 'xlsx';

/**
 * 从URL读取Excel文件
 * @param {string} url Excel文件的URL
 * @returns {Promise<Array>} 解析后的数据
 */
export async function readExcelFromUrl(url) {
  try {
    // 1. 获取文件
    const response = await fetch(url);
    const arrayBuffer = await response.arrayBuffer();
    
    // 2. 解析Excel
    const workbook = XLSX.read(arrayBuffer, { type: 'array' });
    
    // 3. 获取第一个工作表
    const firstSheetName = workbook.SheetNames[0];
    const worksheet = workbook.Sheets[firstSheetName];
    
    // 4. 转换为JSON数据
    const jsonData = XLSX.utils.sheet_to_json(worksheet, {
      header: 1, // 按数组格式输出，包含空单元格
      defval: '', // 空单元格的默认值
    });
    
    return jsonData;
  } catch (error) {
    console.error('读取Excel文件失败:', error);
    throw error;
  }
}

/**
 * 从本地文件读取Excel
 * @param {File} file 文件对象
 * @returns {Promise<Array>} 解析后的数据
 */
export async function readExcelFromFile(file) {
  return new Promise((resolve, reject) => {
    const reader = new FileReader();
    
    reader.onload = (e) => {
      try {
        const arrayBuffer = e.target.result;
        const workbook = XLSX.read(arrayBuffer, { type: 'array' });
        const firstSheetName = workbook.SheetNames[0];
        const worksheet = workbook.Sheets[firstSheetName];
        
        // 转换为JSON数据
        const jsonData = XLSX.utils.sheet_to_json(worksheet, {
          header: 1,
          defval: '',
        });
        
        resolve(jsonData);
      } catch (error) {
        reject(error);
      }
    };
    
    reader.onerror = (error) => reject(error);
    reader.readAsArrayBuffer(file);
  });
}

/**
 * 处理Excel数据，将第一行作为表头
 * @param {Array} data Excel原始数据
 * @returns {Array} 处理后的数据对象数组
 */
export function processExcelData(data) {
  if (!data || data.length === 0) return [];
  
  const headers = data[0]; // 第一行作为表头
  const result = [];
  
  for (let i = 1; i < data.length; i++) {
    const row = data[i];
    const obj = {};
    
    headers.forEach((header, index) => {
      obj[header] = row[index] || '';
    });
    
    result.push(obj);
  }
  
  return result;
}