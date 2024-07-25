//  import store from '@/store'
import { ElMessage } from 'element-plus'
 export default (router: any) => {
 
     router.beforeEach((to: any, from: any, next: () => void) => {
        console.info('from', from)
        const token = localStorage.getItem('token')
        const islogin:boolean = token !== '' && token !== undefined && token !== null && token !== 'null'
        if (to.name !== 'Login' && to.meta.islogin && (!islogin)) {
            // 如果用户未登录且尝试访问非登录页面，则重定向到登录页面
            ElMessage.error('请登录后再访问！')
            const path: string =  window.location.href.split('#')[0]
            window.location.href = path.endsWith('/') ? path + '#/login' : path + '/#/login'
            window.location.reload()
          } else {
            // 如果用户已登录或正在访问登录页面，则正常导航
            next();
          }
 
     })
 
     router.afterEach(() => {
         window.scrollTo(0, 0);
     })
 }
 
 
 