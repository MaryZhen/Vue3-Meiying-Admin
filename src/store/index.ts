import { createStore } from 'vuex'

const store = createStore({
  state: () => ({
    // 初始化状态
    userinfo: {},
    token: ''
  }),
  getters: {
    userInfo: (state: any) => {
      const historyuserInfostr: any = localStorage.getItem('user')
      const hasInfo: boolean = localStorage.getItem('user') !== '' && localStorage.getItem('user') !== undefined && localStorage.getItem('user') !== null
      const userInfo: any = hasInfo ? JSON.parse(historyuserInfostr) : state.userinfo
      return userInfo
    },
    token: (state: any) => {
      const storagetoken = localStorage.getItem('token')
      return storagetoken || state.token
    }
  },
  mutations: {
    setUserInfo(state: any, data: any) {
      state.userinfo = data
    }, 
    setToken(state: any, data: any) {
      localStorage.setItem('token', data)
      state.token = data
    }
  },
  actions: {
    setUserInfoAsync({ commit }, data: any) {
      localStorage.setItem('user', JSON.stringify(data))
      commit('setUserInfo', data)
    }
  },
  modules: {
    // 如果需要的话，可以在这里定义模块
  }
})
export default store
