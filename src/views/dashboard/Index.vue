<template>
  <div class="dashboard" id="dashboard">
  <div class="titlebox">
      数据统计
  </div>
  <div id="searchbox" style="display: flex;">
    <div style="flex: 1;">
    <el-form :inline="true" :model="queryform" class="queryformbox" label-width="80">
      <el-form-item label="开始日期" style="margin-right: 15px;">
        <el-date-picker
          v-model="queryform.begintime"
          type="datetime"
          placeholder="请选择日期时间"
          format="YYYY-MM-DD HH:mm:ss"
          value-format="YYYY-MM-DD HH:mm:ss"
          style="width: 180px;"
        />
      </el-form-item>
      <el-form-item label="结束日期" style="margin-right: 15px;">
        <el-date-picker
        v-model="queryform.endtime"
        type="datetime"
        placeholder="请选择日期时间"
        format="YYYY-MM-DD HH:mm:ss"
        value-format="YYYY-MM-DD HH:mm:ss"
        style="width: 180px;"
      />
      </el-form-item>
      <el-form-item label="账号名称" style="margin-right: 15px;">
        <el-select v-model="queryform.accountid" style="width: 180px;">
          <el-option v-for="item in accountlist" :key="item.id" :label="item.name" :value="item.id" />
        </el-select>
      </el-form-item>
      <el-form-item label="用户名" style="margin-right: 15px;">
        <el-select v-model="queryform.userid" style="width: 120px;" filterable>
          <el-option v-for="item in userlist" :key="item.id" :label="item.name" :value="item.id" />
        </el-select>
      </el-form-item>
      <el-form-item label="状态" style="margin-right: 15px;">
        <el-select v-model="queryform.state" style="width: 180px;">
          <el-option v-for="item in statelist" :key="item.id" :label="item.name" :value="item.id" />
        </el-select>
      </el-form-item>
      <el-form-item label="问题">
        <el-input v-model="queryform.keyword" style="width: 180px;" />
      </el-form-item>
    </el-form>
  </div>
    <div style="text-align: right;">
      <el-button @click="getReportList" plain type="primary" size="default">查询</el-button>
      <el-button @click="exportReport" plain type="primary" size="default">导出</el-button>
      <el-button @click="syncAllFn" plain type="primary" size="default">同步全部</el-button>
    </div>
  </div>
    <el-table
    :data="reportlist"
    stripe
    style="width: 100%"
    :height="tableHeight"
    :show-overflow-tooltip="true"
    :border="true"
  >
    <el-table-column property="account" label="账号名称" width="130" />
    <el-table-column property="name" label="用户名" width="130" />
    <el-table-column property="question" label="问题" width="200" />
    <el-table-column property="state" label="状态" width="100">
      <template #default="scope">
        <el-tag :type="scope.row.state === '1' ? 'danger' : scope.row.state === '2' ? 'warning' : 'success'">
          {{ scope.row.state === '1' ? '已保存' : scope.row.state === '2' ? '已提交' : '已同步' }}
        </el-tag>
      </template>
    </el-table-column>
    <el-table-column property="subTime" label="保存时间" width="200" />
    <el-table-column property="postTime" label="提交时间" width="200" />
    <el-table-column property="url" label="链接">
      <template #default="scope">
        <a :href="scope.row.url" target="_blank">{{ scope.row.url }}</a>
      </template>
    </el-table-column>
    <el-table-column property="operation" label="操作" width="200">
      <template #default="scope">
        <el-button type="success" :loading="scope.row.submitloading" :disabled="scope.row.state !== '1' || submitloading" size="small" @click="submitFn(scope.row)">提交</el-button>
      </template>
    </el-table-column>
  </el-table>
    <el-pagination
      layout="total, prev, pager, next"
      v-bind="reportpage" v-model:current-page="reportcurpage"
      style="margin-top: 10px;justify-content: center;"
      @current-change="changeReportPage"
    />
  </div>
</template>

<script lang="ts">
import { defineComponent, toRefs, reactive, onMounted, getCurrentInstance, ComponentInternalInstance} from 'vue'
import { mapGetters } from 'vuex'
import { getrecordaccounts, getuserdrpdownlist, getrecordrecords, posttobaijiahao, syncall } from '../../api'
import _config from '../../config'
export default defineComponent({
  computed: {
    ...mapGetters(['userInfo'])
  },
  setup() {
    const { proxy }: any = getCurrentInstance() as ComponentInternalInstance
      const state = reactive({
        reportlist: [],
        reportpage: {
          total: 0,
          pageSize: 20,
          small: true,
          background: true
        },
        reportcurpage: 1,
        tableHeight: 500,
        queryform: {
          begintime: '',
          endtime: '',
          accountid: 0,
          keyword: '',
          userid: 0,
          state: '0'
        },
        userlist: [] as any,
        accountlist: [] as any,
        statelist: [{
          id: '0', 
          name: '全部'
        }, {
          id: '1', 
          name: '已保存'
        }, {
          id: '2', 
          name: '已提交'
        }, {
          id: '3', 
          name: '已同步'
        }]
      })
      function getReportList() {
          const { begintime, endtime, accountid } = state.queryform
          if (!begintime) {
            proxy.$message.error('开始时间不能为空！')
            return false
          }
          if (!endtime) {
            proxy.$message.error('结束时间不能为空！')
            return false
          }
          const newqueryform = {
            ...state.queryform
          }
          if (!accountid) {
            newqueryform.accountid = 0
          }
          const params = {
            page: state.reportcurpage,
            pageSize: 20,
            ...newqueryform
          }
          getrecordrecords(params).then((res: any) => {
            state.reportlist = res.list
            state.reportpage.total = res.total
          })
      }
      function changeReportPage() {
        getReportList()
      }
      function exportReport() {
        const { begintime, endtime, accountid, userid, keyword } = state.queryform
          if (!begintime) {
            proxy.$message.error('开始时间不能为空！')
            return false
          }
          if (!endtime) {
            proxy.$message.error('结束时间不能为空！')
            return false
          }
          const newaccountid = accountid || 0
          const newuserid = userid || 0
      const link = document.createElement('a');
        link.href = _config.API_URL + '/record/export?begintime=' + begintime + '&endtime=' + endtime + '&accountid=' + newaccountid + '&userid=' + newuserid + '&keyword=' + keyword;
        // 兼容性处理：对于不支持 download 属性的浏览器，模拟点击链接进行下载
        if (document.body) {
            document.body.appendChild(link);
            link.click();
            document.body.removeChild(link);
        } else {
            console.error('无法下载，页面未加载完成');
        }
      }
      function getHeight() { // 计算表格的高度
        const divobj: any = document.getElementById('dashboard')
        let heightStr: any = 500
        if (divobj) {
          heightStr = divobj?.clientHeight - divobj?.clientHeight - 100
        }
        state.tableHeight = heightStr
      }
      function getaccountlist() {
        getrecordaccounts().then((res: any) => {
            state.accountlist = res
            state.accountlist.push({
              id: 0,
              name: '全部'
            })
        }).catch((error: any) => {
          console.info(error)
        })
      }
      function getuserlist() {
        getuserdrpdownlist().then((res: any) => {
            state.userlist = res
            state.userlist.push({
              id: 0,
              name: '全部'
            })
        }).catch((error: any) => {
          console.info(error)
        })
      }
      function submitFn(row: any) {
        row.submitloading = true
        posttobaijiahao({ openId: row.openId }).then((res: any) => {
          const { code, msg } = res
          if (code === 200) {
            proxy.$message.success(msg)
            getReportList()
          } else {
            proxy.$message.error(msg)
          }
          row.submitloading = false
        }).catch((error: any) => {
          console.info('错误信息====', error)
          row.submitloading = false
        })
      }
      function syncAllFn() {
        syncall().then((res: any) => {
          const { code, msg } = res
          if (code === 200) {
            proxy.$message.success(msg)
            getReportList()
          } else {
            proxy.$message.error(msg)
          }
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
        getReportList,
        getHeight,
        exportReport,
        getaccountlist,
        getuserlist,
        submitFn,
        syncAllFn
      }
  },
  mounted() {
    // this.getReportList()
    this.getaccountlist()
    this.getuserlist()
  }
})
</script>
<style scoped lang="scss">
.dashboard {
height: 100%;
}
#searchbox {
  margin-bottom: 10px;
  width: 100%;
}
</style>