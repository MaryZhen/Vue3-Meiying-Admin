<template>
  <div class="dashboard" id="dashboard">
  <div class="titlebox">
      问题列表
  </div>
  <div id="searchbox" style="display: flex;">
    <div style="flex: 1;">
    <el-form :inline="true" :model="queryform" class="queryformbox" label-width="80">
      <el-form-item label="开始日期">
        <el-date-picker
          v-model="queryform.begintime"
          type="datetime"
          placeholder="请选择日期时间"
          format="YYYY-MM-DD HH:mm:ss"
          value-format="YYYY-MM-DD HH:mm:ss"
          style="width: 200px;"
        />
      </el-form-item>
      <el-form-item label="结束日期">
        <el-date-picker
        v-model="queryform.endtime"
        type="datetime"
        placeholder="请选择日期时间"
        format="YYYY-MM-DD HH:mm:ss"
        value-format="YYYY-MM-DD HH:mm:ss"
        style="width: 200px;"
      />
      </el-form-item>
      <el-form-item label="用户名">
        <el-select v-model="queryform.userid" style="width: 120px;" filterable>
          <el-option v-for="item in userlist" :key="item.id" :label="item.name" :value="item.id" />
        </el-select>
      </el-form-item>
      <el-form-item label="状态">
        <el-select v-model="queryform.state" style="width: 200px;">
            <el-option label="全部" :value="-1" />
            <el-option label="未回答" :value="0" />
            <el-option label="已回答" :value="1" />
            <el-option label="跳过" :value="2" />
            <el-option label="占用" :value="3" />
        </el-select>
      </el-form-item>
      <el-form-item label="问题">
        <el-input v-model="queryform.keyword" style="width: 200px;" />
      </el-form-item>
    </el-form>
  </div>
    <div style="text-align: right;">
      <el-button @click="getQuestionList" plain type="primary" size="default">查询</el-button>
      <el-upload
        ref="uploadRef"
        :show-file-list="false"
        :action="uploadUrl"
        :auto-upload="true"
        :on-change="uploadDone"
        v-model="fileList"
        :headers="{
          authorization: token
        }"
        style="display: inline-block;margin-left: 10px;"
      >
        <template #trigger>
          <el-button plain type="primary" size="default">导入</el-button>
        </template>
        <!-- <el-button class="ml-3" type="success" @click="submitUpload">
          upload to server
        </el-button> -->
      </el-upload>
    </div>
  </div>
  <div style="margin-bottom: 10px;">
    <el-button @click="batchdelquestionsFn" plain type="danger" size="default">批量删除</el-button>
  </div>
    <el-table
    :data="questionlist"
    stripe
    style="width: 100%"
    :height="tableHeight"
    :show-overflow-tooltip="true"
    :border="true"
    ref="questionTableRef"
  >
    <el-table-column type="selection" width="55" />
    <el-table-column property="question" label="问题" width="300" />
    <el-table-column property="fileName" label="文件名称" width="200" />
    <el-table-column property="answerd" label="状态" width="120">
      <template #default="scope">
        <div style="width: 100%;height: 32px; padding-right: 30px;position: relative;">
          <el-tag :type="scope.row.answerd === 0 ? 'danger' : scope.row.answerd === 1 ? 'success' : scope.row.answerd === 2 ? 'warning' : 'info'">
            {{ scope.row.answerd === 0 ? '未回答' : scope.row.answerd === 1 ? '已回答' : scope.row.answerd === 2 ? '跳过' : '占用' }}
          </el-tag>
            <el-popover
            placement="bottom"
            title="切换状态"
            :width="200"
            trigger="click"
            :hide-after="100000000"
            :visible="scope.row.visible"
          >
            <div style="text-align: right;">
              <el-select v-model="scope.row.newstate" placeholder="请选择状态" style="width: 174px;margin-bottom: 20px;">
                <el-option label="未回答" :value="0" />
                <el-option label="已回答" :value="1" />
                <el-option label="跳过" :value="2" />
                <el-option label="占用" :value="3" />
              </el-select>
              <el-button @click="() => { scope.row.visible = false }" size="small">取消</el-button>
              <el-button @click="changeStatus(scope.row)" size="small" type="primary">确定</el-button>
            </div>
            <template #reference>
              <a @click="() => { scope.row.visible = true }" style="cursor: pointer;position: absolute;right: 0;top: 4px;font-size: 16px;">
              <el-icon title="切换状态"><Switch /></el-icon>
            </a>
            </template>
          </el-popover>
      </div>
      </template>
    </el-table-column>
    <el-table-column property="skipReason" label="跳过原因" />
    <el-table-column property="userName" label="操作人" width="120" />
    <el-table-column property="answerTime" label="操作时间" width="200" />
    <el-table-column property="createTime" label="创建时间" width="200" />
    <el-table-column property="operation" label="操作" width="120">
        <template #default="scope">
          <el-popconfirm title="确定要删除?" @confirm="delquestionFn(scope.row)">
            <template #reference>
              <el-button type="danger" size="small" title="删除问题">删除</el-button>
            </template>
          </el-popconfirm>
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
import { defineComponent, toRefs, reactive, onMounted, getCurrentInstance, ComponentInternalInstance, ref} from 'vue'
import { mapGetters } from 'vuex'
import { getquestions, delquestion, batchdelquestions, changequestionstate, importquestions, getuserdrpdownlist } from '../../api'
import _config from '../../config'
import { ElTable } from 'element-plus'
export default defineComponent({
  computed: {
    ...mapGetters(['userInfo'])
  },
  setup() {
    const { proxy }: any = getCurrentInstance() as ComponentInternalInstance
      const state = reactive({
        questionlist: [],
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
          state: -1,
          keyword: '',
          userid: 0
        },
        userlist: [] as any,
        accountlist: [],
        uploadUrl: _config.API_URL + '/question/upload',
        fileList: [],
        token: localStorage.getItem('token')
      })
      function getQuestionList() {
          const { begintime, endtime } = state.queryform
          if (!begintime) {
            proxy.$message.error('开始时间不能为空！')
            return false
          }
          if (!endtime) {
            proxy.$message.error('结束时间不能为空！')
            return false
          }
          const params = {
            page: state.reportcurpage,
            pageSize: 20,
            ...state.queryform,
          }
          getquestions(params).then((res: any) => {
            state.questionlist = res.list
            state.reportpage.total = res.total
          })
      }
      function changeReportPage() {
        getQuestionList()
      }
      function getHeight() { // 计算表格的高度
        const divobj: any = document.getElementById('dashboard')
        let heightStr: any = 500
        if (divobj) {
          heightStr = divobj?.clientHeight - divobj?.clientHeight - 100
        }
        state.tableHeight = heightStr
      }
      function delquestionFn(row) {
        delquestion({
          id: row.id
        }).then((res: any) => {
          if (res.code === 200) {
            proxy.$message.success(res.msg)
            getQuestionList()
          } else {
            proxy.$message.error(res.msg)
          }
        })
      }
      const questionTableRef = ref<InstanceType<typeof ElTable>>()
      function batchdelquestionsFn() {
        const rows: any = questionTableRef.value!.getSelectionRows()
        const idsArr: any = rows.map((v: any) => v.id)
        const idsStr: string = idsArr.join(',')
        batchdelquestions({
          ids: idsStr
        }).then((res: any) => {
          if (res.code === 200) {
            proxy.$message.success(res.msg)
            getQuestionList()
          } else {
            proxy.$message.error(res.msg)
          }
        })
      }
      function changeStatus(row : any) {
            changequestionstate({
                id: row.id,
                state: row.newstate
            }).then((res: any) => {
                if (res.code === 200) {
                    proxy.$message.success(res.msg)
                    getQuestionList()
                } else {
                    proxy.$message.error(res.msg)
                }
            }).catch((error: any) => {
                console.info(error)
            })
        }
        function beforeUpload(file: any) {
           // 生成唯一标识符作为文件的唯一性标识
          const uniqueIdentifier = new Date().getTime();
          // 将唯一标识符添加到文件对象
          file.uid = uniqueIdentifier;
          const formData = new FormData();
          formData.append('file', file);
          importquestions(formData).then(() => {
            proxy.$message.success('上传成功！')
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
        const uploadDone = async (file) => {
          if (file.response?.code === 200) {
            proxy.$message.success('上传成功！')
            state.fileList = []
          }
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
        getQuestionList,
        getHeight,
        delquestionFn,
        batchdelquestionsFn,
        changeStatus,
        beforeUpload,
        uploadDone,
        // getaccountlist,
        getuserlist,
        questionTableRef
      }
  },
  mounted() {
    // this.getaccountlist()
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