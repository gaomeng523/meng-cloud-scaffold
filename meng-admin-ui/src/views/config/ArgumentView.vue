<script setup lang="ts">
import { ElMessage, type FormInstance, type FormRules } from 'element-plus'
import { onMounted, reactive, ref } from 'vue'
import { addArgument, type ArgumentVO, editArgument, getArgumentList } from '@/api/admin'

const loading = ref(false)
const list = ref<ArgumentVO[]>([])
const total = ref(0)

const query = reactive({
  pageNo: 1,
  pageSize: 10,
  name: '',
  configKey: '',
})

const dialogVisible = ref(false)
const isEdit = ref(false)
const formRef = ref<FormInstance>()

const form = reactive({
  configKey: '',
  name: '',
  value: '',
  remark: '',
})

const rules: FormRules = {
  configKey: [{ required: true, message: '请输入参数键', trigger: 'blur' }],
  name: [{ required: true, message: '请输入参数名称', trigger: 'blur' }],
  value: [{ required: true, message: '请输入参数值', trigger: 'blur' }],
}

async function fetchList() {
  loading.value = true
  try {
    const res = await getArgumentList({
      pageNo: query.pageNo,
      pageSize: query.pageSize,
      name: query.name || undefined,
      configKey: query.configKey || undefined,
    })
    list.value = res.list || []
    total.value = res.totals || 0
  } finally {
    loading.value = false
  }
}

function openAdd() {
  isEdit.value = false
  Object.assign(form, { configKey: '', name: '', value: '', remark: '' })
  dialogVisible.value = true
}

function openEdit(row: ArgumentVO) {
  isEdit.value = true
  Object.assign(form, {
    configKey: row.configKey,
    name: row.name,
    value: row.value,
    remark: row.remark || '',
  })
  dialogVisible.value = true
}

async function handleSubmit() {
  if (!formRef.value) return
  await formRef.value.validate(async (valid) => {
    if (!valid) return
    if (isEdit.value) {
      await editArgument(form)
    } else {
      await addArgument(form)
    }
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
        <el-input v-model="query.name" placeholder="参数名称" clearable style="width: 180px" />
        <el-input v-model="query.configKey" placeholder="参数键 (configKey)" clearable style="width: 200px" />
        <el-button type="primary" @click="query.pageNo = 1; fetchList()">查询</el-button>
      </div>
      <el-button type="primary" @click="openAdd">新增参数</el-button>
    </div>

    <el-table :data="list" v-loading="loading" border stripe>
      <el-table-column prop="id" label="ID" width="110" />
      <el-table-column prop="name" label="参数名称" width="180" />
      <el-table-column prop="configKey" label="参数键 (configKey)" width="200" />
      <el-table-column prop="value" label="参数值" />
      <el-table-column prop="remark" label="备注" width="180" />
      <el-table-column label="操作" width="100" fixed="right">
        <template #default="{ row }">
          <el-button link type="primary" @click="openEdit(row)">编辑</el-button>
        </template>
      </el-table-column>
    </el-table>

    <div class="pager">
      <el-pagination
        v-model:current-page="query.pageNo"
        v-model:page-size="query.pageSize"
        :total="total"
        layout="total, prev, pager, next"
        @current-change="fetchList"
      />
    </div>

    <el-dialog v-model="dialogVisible" :title="isEdit ? '编辑参数' : '新增参数'" width="460px">
      <el-form ref="formRef" :model="form" :rules="rules" label-width="90px">
        <el-form-item label="参数键" prop="configKey">
          <el-input v-model="form.configKey" :disabled="isEdit" placeholder="例如 sys_hot_city" />
        </el-form-item>
        <el-form-item label="参数名称" prop="name">
          <el-input v-model="form.name" />
        </el-form-item>
        <el-form-item label="参数值" prop="value">
          <el-input v-model="form.value" type="textarea" :rows="2" />
        </el-form-item>
        <el-form-item label="备注">
          <el-input v-model="form.remark" />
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
.pager {
  margin-top: 16px;
  display: flex;
  justify-content: flex-end;
}
</style>
