<template>
    <el-dialog
      title="新增用户"
      v-model="dialogVisible"
      width="400"
      append-to-body
      @close="resetForm"
    >
      <el-form :model="form" :rules="rules" ref="formRef" label-width="100px">
        <el-form-item label="用户名" prop="name">
          <el-input v-model="form.name" auto-complete="new-password"></el-input>
        </el-form-item>
        <el-form-item label="密码" prop="password">
          <el-input v-model="form.password" type="password" auto-complete="new-password"></el-input>
        </el-form-item>
        <el-form-item label="确认密码" prop="password">
          <el-input v-model="form.confirmPassword" type="password" auto-complete="new-password"></el-input>
        </el-form-item>
        <el-form-item label="主题可编辑">
          <el-switch v-model="form.enabletitle" :active-value="1" :inactive-value="0" type="text" />
        </el-form-item>
        <el-form-item>
          <el-button type="primary" @click="submitForm">提交</el-button>
          <el-button @click="dialogVisible = false">取消</el-button>
        </el-form-item>
      </el-form>
    </el-dialog>
  </template>
  
  <script lang="ts">
  import { defineComponent, ref, getCurrentInstance, ComponentInternalInstance } from 'vue';
  import { submituseradd } from '../../api'
  
  export default defineComponent({
    name: 'AddUser',
    emits: ['getuserlist'],
    setup(props, context) {
      console.info('props', props)
      const { proxy }: any = getCurrentInstance() as ComponentInternalInstance
      const dialogVisible = ref(false);
      const form = ref({
        name: '',
        password: '',
        confirmPassword: '',
        enabletitle: 0
      });
      const confirmPasswordValidator = (rule: any, value: any, callback) => {
        console.info('rule', rule)
        if (value === '') {
          callback(new Error('请再次输入新密码!'));
        } else if (value !== form.value.password) {
          callback(new Error('两次输入的新密码不一致!'));
        } else {
          callback();
        }
      };
      const rules = {
        name: [
          { required: true, message: '请输入用户名！', trigger: 'blur' }
        ],
        password: [
          { required: true, message: '请输入密码！', trigger: 'blur' },
          { min: 6, max: 15, message: '长度在 6 到 15 个字符', trigger: 'blur' },
        ],
        confirmPassword: [
          { required: true, message: '请再次输入密码', trigger: 'blur' },
          { validator: confirmPasswordValidator, trigger: 'blur' },
        ],
      };
      const formRef = ref<HTMLImageElement | any>()
      const submitForm = () => {
        formRef.value.validate((valid) => {
          if (valid) {
            // 表单验证通过，处理提交逻辑
            const { password, name, enabletitle } = form.value
            submituseradd({ password, name, enabletitle }).then((res: any) => {
              proxy.$message.success(res.msg)
              dialogVisible.value = false;
            context.emit('getuserlist')
            })
          }
        });
      };
  
      const resetForm = () => {
        form.value = {
          name: '',
          password: '',
          confirmPassword: '',
          enabletitle: 0
        };
        formRef.value.resetFields();
      };
      const showuserdialog = () => {
        dialogVisible.value = true;
      };
      return {
        dialogVisible,
        formRef,
        form,
        rules,
        submitForm,
        resetForm,
        showuserdialog
      };
    }
  });
  </script>