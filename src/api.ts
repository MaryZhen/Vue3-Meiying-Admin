import fetch from './utils/axios'
// 账户--用户登录
export const submitauthlogin = (params: any = {}) => fetch('auth/login', params, 'post')
// 账户--修改密码
export const changepassword = (params: any = {}) => fetch('auth/change', params, 'post')

// 报表--账号列表
export const getrecordaccounts = (params: any = {}) => fetch('record/accounts', params, 'get')
// 报表--列表
export const getrecordrecords = (params: any = {}) => fetch('record/records', params, 'get')
// 报表--导出
export const getrecordreexport = (params: any = {}) => fetch('record/export', params, 'get')
// 报表--同步
export const syncsingle = (params: any = {}) => fetch('record/syncsigle', params, 'get')
// 报表--同步全部
export const syncall = (params: any = {}) => fetch('record/syncall', params, 'get')
// 报表--提交
export const posttobaijiahao = (params: any = {}) => fetch('record/posttobaijiahao', params, 'get')

// 用户管理--新增
export const submituseradd = (params: any = {}) => fetch('user/add', params, 'post')
// 用户管理--编辑用户名称
export const updateuser = (params: any = {}) => fetch('user/update', params, 'post')
// 用户管理--修改用户密码
export const changeuserpw = (params: any = {}) => fetch('user/change', params, 'post')
// 用户管理--修改用户状态
export const changeuserstatus = (params: any = {}) => fetch('user/state', params, 'post')
// 用户管理--标题可编辑状态修复
export const changeTitleState = (params: any = {}) => fetch('user/enabletitle', params, 'post')
// 用户管理--用户列表
export const getuserusers = (params: any = {}) => fetch('user/users', params, 'get')
// 用户管理--用户列表
export const getuserdrpdownlist = (params: any = {}) => fetch('user/dropdown', params, 'get')

// 问题管理--问题列表
export const getquestions = (params: any = {}) => fetch('question/questions', params, 'get')
// 问题管理--问题导入
export const importquestions = (params: any = {}) => fetch('question/upload', params, 'post')
// 问题管理--问题删除
export const delquestion = (params: any = {}) => fetch('question/del', params, 'get')
// 问题管理--问题状态修改
export const changequestionstate = (params: any = {}) => fetch('question/state', params, 'get')
// 问题管理--问题批量删除
export const batchdelquestions = (params: any = {}) => fetch('question/batchdel', params, 'get')

