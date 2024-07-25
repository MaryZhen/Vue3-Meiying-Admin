<template>
    <div class="dashboard" id="dashboard">
    <div class="titlebox">
        用户列表
    </div>
    <div id="searchbox">
        <span style="display: inline-block;margin-right: 10px;font-size: 14px;">用户名</span>
        <el-input style="width: 240px;margin-right: 10px;" v-model="queryform.keyword" placeholder="请输入用户名" />
        <span style="display: inline-block;width: 80px;text-align: right;margin-right: 10px;;font-size: 14px;">用户状态</span>
        <el-select style="width: 80px;margin-right: 10px;" v-model="queryform.state">
            <el-option label="正常" :value="1" />
            <el-option label="禁用" :value="0" />
        </el-select>
        <el-button @click="getUserList" plain type="primary" size="default">查询</el-button>
        <el-button @click="adduser" plain type="primary" size="default">新增</el-button>
    </div>
      <el-table
      :data="users"
      stripe
      style="width: 100%"
      :height="tableHeight"
      :show-overflow-tooltip="true"
      :border="true"
    >
      <el-table-column property="name" label="用户名" width="300">
        <template #default="scope">
            <div>
                <div v-if="scope.row.isnameeditable" style="width: 100%;height: 32px; padding-right: 30px;position: relative;">
                    <el-input style="width: 240px; margin-right: 10px;" type="text" v-model="scope.row.name" />
                    <a style="cursor: pointer;position: absolute;right: 0;top: 4px;font-size: 16px;" @click="submitname(scope.row)">
                        <el-icon title="完成"><Finished /></el-icon>
                    </a>
                </div>
                <div v-else style="width: 100%;height: 32px; padding-right: 30px;position: relative;">
                    <span style="display: inline-block;width: 240px; height: 26px; line-height: 26px; margin-right: 10px;">{{ scope.row.name }}</span>
                    <a style="cursor: pointer;position: absolute;right: 0;top: 4px;font-size: 16px;" @click="editname(scope.row)">
                        <el-icon title="编辑"><EditPen /></el-icon>
                    </a>
                </div>
            </div>
        </template>
      </el-table-column>
      <el-table-column property="state" label="用户状态" width="200">
        <template #default="scope">
        <div style="width: 100%;height: 32px; padding-right: 30px;position: relative;">
            <el-tag :type="scope.row.state === 1 ? 'success' : 'info'">{{ scope.row.state === 1 ? '正常' : '禁用' }}</el-tag>
            <a @click="changeStatus(scope.row)" style="cursor: pointer;position: absolute;right: 0;top: 4px;font-size: 16px;">
                <el-icon class="isloading" v-if="scope.row.loading1"><Loading /></el-icon>
                <el-icon title="切换状态" v-else><Switch /></el-icon>
            </a>
        </div>
      </template>
      </el-table-column>
      <el-table-column property="enableTitle" label="标题可编辑" width="200">
        <template #default="scope">
        <div style="width: 100%;height: 32px; padding-right: 30px;position: relative;">
            <el-tag :type="scope.row.enableTitle === 1 ? 'success' : 'danger'">{{ scope.row.enableTitle === 1 ? '是' : '否' }}</el-tag>
            <a @click="changeTitleStateFn(scope.row)" style="cursor: pointer;position: absolute;right: 0;top: 4px;font-size: 16px;">
                <el-icon title="切换编辑状态"><Switch /></el-icon>
            </a>
        </div>
      </template>
      </el-table-column>
      <el-table-column property="createTime" label="创建时间" width="200" />
      <el-table-column property="operation" label="密码操作" width="200">
        <template #default="scope">
        <el-button type="danger" size="small" @click="resetpassword(scope.row)" title="重置为123456">重置</el-button>
      </template>
      </el-table-column>
    </el-table>
      <el-pagination
        layout="total, prev, pager, next"
        v-bind="reportpage" v-model:current-page="reportcurpage"
        style="margin-top: 10px;justify-content: center;"
        @current-change="changeReportPage"
      />
    <add-user ref="userref" @getuserlist="getUserList" />
    </div>
  </template>
  
  <script lang="ts">
  import { defineComponent, toRefs, reactive, onMounted, getCurrentInstance, ComponentInternalInstance, ref} from 'vue'
  import { mapGetters } from 'vuex'
  import AddUser from './AddUser.vue'
  import { updateuser, changeuserstatus, getuserusers, changeuserpw, changeTitleState } from '../../api'
  export default defineComponent({
    components: { AddUser },
    computed: {
      ...mapGetters(['userInfo'])
    },
    setup() {
        const { proxy }: any = getCurrentInstance() as ComponentInternalInstance
        const state = reactive({
          users: [],
          reportpage: {
            total: 100000,
            pageSize: 20,
            small: true,
            background: true
          },
          reportcurpage: 1,
          tableHeight: 500,
          queryform: {
            searchkey: '',
            state: 1,
            keyword: ''
          },
          userlist: []
        })
        async function getUserList() {
            const params = {
              page: state.reportcurpage,
              pageSize: 20,
              ...state.queryform
            }
            getuserusers(params).then((res: any) => {
                console.info('当前的用户列表返回值是', res)
                state.users = res.list
                state.reportpage.total = res.total
            })
        }
        function changeReportPage() {
            getUserList()
        }
        function getHeight() { // 计算表格的高度
          const divobj: any = document.getElementById('dashboard')
          let heightStr: any = 500
          if (divobj) {
            heightStr = divobj?.clientHeight - divobj?.clientHeight - 100
          }
          state.tableHeight = heightStr
        }
        const userref = ref<HTMLImageElement | any>()
        function adduser() { // 添加用户
            userref.value.showuserdialog()
        }
        function changeStatus(row : any) {
            row.loading1 = true
            changeuserstatus({
                id: row.id,
                state: row.state === 1 ? 0 : 1
            }).then((res: any) => {
                if (res.code === 200) {
                    proxy.$message.success(res.msg)
                    getUserList()
                } else {
                    proxy.$message.error(res.msg)
                }
                row.loading1 = false
            }).catch((error: any) => {
                console.info(error)
                row.loading1 = false
            })
        }
        function changeTitleStateFn(row : any) {
            changeTitleState({
                id: row.id,
                enabletitle: row.enableTitle === 1 ? 0 : 1
            }).then((res: any) => {
                if (res.code === 200) {
                    proxy.$message.success(res.msg)
                    getUserList()
                } else {
                    proxy.$message.error(res.msg)
                }
            }).catch((error: any) => {
                console.info(error)
            })
        }
        function submitname(row) { // 点击编辑按钮
            updateuser({
                id: row.id,
                name: row.name
            }).then((res: any) => {
                if (res.code === 200) {
                    row.isnameeditable = false
                    // getUserList()
                }
            })
        }
        function editname(row) {
            row.isnameeditable = true
        }
        function resetpassword(row) { // 重置密码
            changeuserpw({
                id: row.id,
                password: '123456'
            }).then((res: any) => {
                const { code, msg } = res
                code === 200 ? proxy.$message.success(msg) : proxy.$message.error(msg)
            })
        }
        onMounted(() => {
            getHeight()
            window.onresize = () => {
                getHeight()
            }
        });
        return {
          ...toRefs(state),
          changeReportPage,
          getUserList,
          getHeight,
          adduser,
          changeStatus,
          userref,
          submitname,
          editname,
          resetpassword,
          changeTitleStateFn
        }
    },
    mounted() {
      this.getUserList()
    }
  })
  </script>
<style scoped lang="scss">
.dashboard {
  height: 100%;
}
#searchbox {
  margin-bottom: 20px;
}
</style>