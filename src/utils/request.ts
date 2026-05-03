// src/utils/request.ts
import axios from 'axios';

// 创建实例
const request = axios.create({
  baseURL: 'http://localhost:3001/api',
  timeout: 5000,
});

export default request;