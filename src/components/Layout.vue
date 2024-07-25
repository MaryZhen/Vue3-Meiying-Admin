<template>
    <el-container class="layout-container-demo" style="height: 100%;">
      <el-aside width="200px">
        <div class="logocontainer">
            <img src="../assets/logo.svg" style="width: 50px;">
            <span style="display: inline-block;
    line-height: 50px;
    height: 50px;
    position: absolute;
    top: 0;font-weight: bold;">美影后台管理系统</span>
        </div>
        <el-scrollbar>
          <el-menu :default-openeds="['2']" :router="true" :default-active="activemenu">
            <el-menu-item index="/view/dashboard">
                <el-icon><Menu /></el-icon>
                <span>数据统计</span>
            </el-menu-item>
            <el-menu-item index="/view/questionlist">
              <el-icon><QuestionFilled /></el-icon>
              <span>问题管理</span>
            </el-menu-item>
            <el-sub-menu index="2">
              <template #title>
                <el-icon><UserFilled /></el-icon>用户管理
              </template>
              <el-menu-item index="/view/userlist">用户列表</el-menu-item>
            </el-sub-menu>
          </el-menu>
        </el-scrollbar>
      </el-aside>
  
      <el-container>
        <el-header style="text-align: right; font-size: 14px;">
          <div class="toolbar">
            <el-avatar
        style="margin-right: 10px;"
      ><img src="../assets/123.png" /></el-avatar>
            <el-dropdown @command="dropdownclick">
                <span style="color: white;">
                admin
                </span>
              <template #dropdown>
                <el-dropdown-menu>
                  <el-dropdown-item command="modifypassword"><el-icon><EditPen /></el-icon>修改密码</el-dropdown-item>
                  <el-dropdown-item command="outlogin"><el-icon><SwitchButton /></el-icon>退出登录</el-dropdown-item>
                </el-dropdown-menu>
              </template>
            </el-dropdown>
            <!-- <span>管理员</span> -->
          </div>
        </el-header>
  
        <el-main>
            <router-view />
          <!-- <el-scrollbar>
            <el-table :data="tableData">
              <el-table-column prop="date" label="Date" width="140" />
              <el-table-column prop="name" label="Name" width="120" />
              <el-table-column prop="address" label="Address" />
            </el-table>
          </el-scrollbar> -->
        </el-main>
        <el-footer style="height: 32px;line-height: 32px;box-shadow: 0 -1px 10px -1px rgba(0, 0, 0, 0.1);text-align: center;font-size: 12px;">© 2024-2054 xx信息技术有限公司 版权所有</el-footer>
      </el-container>
    </el-container>
    <ResetPasswordDialog ref="pwref" />
  </template>
  
  <script lang="ts">
 import { defineComponent, ref } from 'vue'
import { useRouter } from 'vue-router'
import ResetPasswordDialog from '../views/login/ResetPasswordDialog.vue'
export default defineComponent({
  components: { ResetPasswordDialog },
  setup() {
    const router = useRouter()
    const pwref = ref<HTMLImageElement | any>()
    function dropdownclick(command: string | number | object) {
      if (command === 'outlogin') { // 如果是退出登录
        localStorage.clear()
        router.push({
            path: '/login'
        })
      } else if (command === 'modifypassword') { // 如果是修改密码
        pwref.value.showpwmodal()
      }
    }
    return {
      pwref,
      dropdownclick
    }
  },
  computed: {
    activemenu() {
      return this.$route.path
    }
  },
})
  </script>
  
  <style scoped>
  .layout-container-demo .el-header {
    position: relative;
    background-color: #337ecc;
    color: white;
    height: 50px;
  }
  .logocontainer {
    position: absolute;
    top: 0;
    left: 0;
    background-color: #337ecc;
    width: 200px;
    height: 50px;
    color: white;
    line-height: 50px;
  }
  .layout-container-demo .el-aside {
    /* background: #032850; */
    position: relative;
    padding-top: 50px;
    box-shadow: 1px 0 5px -1px rgba(0, 0, 0, 0.2); /* 右边阴影效果 */
  }
  .layout-container-demo .el-menu {
    border-right: none;
    background-color: white;
  }
  .layout-container-demo .el-main {
    padding: 0 15px 15px 15px;
  }
  .layout-container-demo .toolbar {
    display: inline-flex;
    align-items: center;
    justify-content: center;
    height: 100%;
    right: 20px;
  }
  :focus-visible {
    outline: none;
}
  </style>