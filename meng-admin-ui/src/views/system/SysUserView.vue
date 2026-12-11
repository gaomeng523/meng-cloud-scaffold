<script setup lang="ts">
import { ElMessage, type FormInstance, type FormRules } from 'element-plus'
import { onMounted, reactive, ref } from 'vue'
import { addOrEditSysUser, getSysUserList, type SysUserDTO, type SysUserVo } from '@/api/admin'

const loading = ref(false)
const list = ref<SysUserVo[]>([])

const query = reactive({
  phoneNumber: '',
  status: '',
})

const dialogVisible = ref(false)
const isEdit = ref(false)
const formRef = ref<FormInstance>()

const form = reactive<SysUserDTO>({
  userId: undefined,
  phoneNumber: '',
  nickName: '',
  password: '',
  identity: 'platform_admin',
  status: 'enable',
  remark: '',
})

const rules: FormRules = {
  nickName: [{ required: true, message: '请输入昵称', trigger: 'blur' }],
  phoneNumber: [{ required: true, message: '请输入手机号', trigger: 'blur' }],
  identity: [{ required: true, message: '请选择身份', trigger: 'change' }],
  status: [{ required: true, message: '请选择状态', trigger: 'change' }],
}

async function fetchList() {
  loading.value = true
  try {
    list.value = await getSysUserList({
      phoneNumber: query.phoneNumber || undefined,
      status: query.status || undefined,
    })
  } finally {
    loading.value = false
  }
}

function openAdd() {
  isEdit.value = false
  Object.assign(form, {
    userId: undefined,
    phoneNumber: '',
    nickName: '',
    password: '',
    identity: 'platform_admin',
    status: 'enable',
    remark: '',
  })
  dialogVisible.value = true
}

function openEdit(row: SysUserVo) {
  isEdit.value = true
  Object.assign(form, {
    userId: row.userId,
    phoneNumber: row.phoneNumber,
    nickName: row.nickName,
    password: '',
    identity: row.identity,
    status: row.status,
    remark: row.remark || '',
  })
  dialogVisible.value = true
}

async function handleSubmit() {
  if (!formRef.value) return
  await formRef.value.validate(async (valid) => {
    if (!valid) return
    if (!isEdit.value && !form.password) {
      ElMessage.warning('新增用户必须填写密码（仅字母和数字）')
      return
    }
    await addOrEditSysUser({
      ...form,
      password: form.password || undefined,
    })
    ElMessage.success(isEdit.value ? '修改成功' : '新增成功')
    dialogVisible.value = false
    fetchList()
  })
}

onMounted(fetchList)
</script>

<template>
  <el-card shadow="never">
    <div class="toolbar">
      <div class="filters">
        <el-input v-model="query.phoneNumber" placeholder="手机号精确查询" clearable style="width: 200px" />
        <el-select v-model="query.status" placeholder="状态" clearable style="width: 140px">
          <el-option label="启用" value="enable" />
          <el-option label="停用" value="disable" />
        </el-select>
        <el-button type="primary" @click="fetchList">查询</el-button>
      </div>
      <el-button type="primary" @click="openAdd">新增管理员</el-button>
    </div>

    <el-table :data="list" v-loading="loading" border stripe>
      <el-table-column prop="userId" label="ID" width="110" />
      <el-table-column prop="nickName" label="昵称" width="140" />
      <el-table-column prop="phoneNumber" label="手机号" width="150" />
      <el-table-column prop="identity" label="身份" width="150">
        <template #default="{ row }">
          <el-tag>{{ row.identity }}</el-tag>
        </template>
      </el-table-column>
      <el-table-column prop="status" label="状态" width="100">
        <template #default="{ row }">
          <el-tag :type="row.status === 'enable' ? 'success' : 'danger'">
            {{ row.status === 'enable' ? '启用' : '停用' }}
          </el-tag>
        </template>
      </el-table-column>
      <el-table-column prop="remark" label="备注" />
      <el-table-column label="操作" width="100" fixed="right">
        <template #default="{ row }">
          <el-button link type="primary" @click="openEdit(row)">编辑</el-button>
        </template>
      </el-table-column>
    </el-table>

    <el-dialog v-model="dialogVisible" :title="isEdit ? '编辑管理员' : '新增管理员'" width="460px">
      <el-form ref="formRef" :model="form" :rules="rules" label-width="80px">
        <el-form-item label="手机号" prop="phoneNumber">
          <el-input v-model="form.phoneNumber" placeholder="11位手机号" />
        </el-form-item>
        <el-form-item label="昵称" prop="nickName">
          <el-input v-model="form.nickName" />
        </el-form-item>
        <el-form-item label="密码" prop="password">
          <el-input
            v-model="form.password"
            type="password"
            show-password
            :placeholder="isEdit ? '留空表示不修改密码' : '字母或数字，不超过20位'"
          />
        </el-form-item>
        <el-form-item label="身份" prop="identity">
          <el-select v-model="form.identity" style="width: 100%">
            <el-option label="超级管理员 (super_admin)" value="super_admin" />
            <el-option label="平台管理员 (platform_admin)" value="platform_admin" />
          </el-select>
        </el-form-item>
        <el-form-item label="状态" prop="status">
          <el-radio-group v-model="form.status">
            <el-radio value="enable">启用</el-radio>
            <el-radio value="disable">停用</el-radio>
          </el-radio-group>
        </el-form-item>
        <el-form-item label="备注">
          <el-input v-model="form.remark" type="textarea" :rows="2" />
        </el-form-item>
      </el-form>
      <template #footer>
        <el-button @click="dialogVisible = false">取消</el-button>
        <el-button type="primary" @click="handleSubmit">保存</el-button>
      </template>
    </el-dialog>
  </el-card>
</template>

<style scoped>
.toolbar {
  display: flex;
  justify-content: space-between;
  margin-bottom: 16px;
}
.filters {
  display: flex;
  gap: 10px;
}
</style>
