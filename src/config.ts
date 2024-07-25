// const prefix = import.meta.env

import { version } from '../package.json'
const isDev = import.meta.env.DEV
export default {
  BASE_URL: isDev ? '/' : './',
  VERSION: version,
  APP_NAME: '美影后台管理系统',
  // API_URL: isDev ? 'http://localhost:9998' : '${API}',
  // API_URL: 'https://palxp.cn:8887', // 服务端地址
  // API_URL: 'http://82.157.209.9:9098/api', // 服务端地址
  API_URL: 'http://82.157.209.9:8098/api', // 服务端地址
  // API_URL: 'http://82.157.209.9:9098/api', // 服务端地址
}
