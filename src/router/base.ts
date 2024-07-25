/*
 * @Author: ShawnPhang
 * @Date: 2021-08-19 18:43:22
 * @Description: 前端路由
 * @LastEditors: ShawnPhang <https://m.palxp.cn>
 * @LastEditTime: 2023-09-19 17:32:04
 */
export default [
  // {
  //   path: '/',
  //   name: 'Login',
  //   component: () => import('../views/login/Index.vue'),
  //   children: [
  //     {
  //       name: 'Login',
  //       path: '/login',
  //       component: () => import(/* webpackChunkName: 'login' */ '../views/login/Index.vue'),
  //     },
  //   ],
  // },
  { path: '/', redirect: '/view/dashboard' },
  { path: '/view', redirect: '/view/dashboard' },
  {
    path: '/login',
    name: 'Login',
    component: () => import(/* webpackChunkName: 'login' */ '../views/login/Index.vue'),
  },
  {
    path: '/view',
    name: 'view',
    component: () => import(/* webpackChunkName: 'layout' */ '../components/Layout.vue'),
    children: [{
      name: 'dashboard',
      path: 'dashboard',
      component: () => import(/* webpackChunkName: 'dashboard' */ '../views/dashboard/Index.vue'),
      meta: {
        islogin: true
      }
    }, {
      name: 'userlist',
      path: 'userlist',
      component: () => import(/* webpackChunkName: 'UserList' */ '../views/user/UserList.vue'),
      meta: {
        islogin: true
      }
    }, {
      name: 'questionlist',
      path: 'questionlist',
      component: () => import(/* webpackChunkName: 'UserList' */ '../views/question/QuestionList.vue'),
      meta: {
        islogin: true
      }
    }]
  }
]
