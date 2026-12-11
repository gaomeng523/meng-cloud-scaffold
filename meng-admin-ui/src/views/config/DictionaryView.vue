<script setup lang="ts">
import { ElMessage } from 'element-plus'
import { onMounted, reactive, ref } from 'vue'
import {
  addDictData,
  addDictType,
  type DictionaryDataVo,
  type DictionaryTypeVO,
  editDictData,
  editDictType,
  getDictDataList,
  getDictTypeList,
} from '@/api/admin'

const typeList = ref<DictionaryTypeVO[]>([])
const dataList = ref<DictionaryDataVo[]>([])
const selectedTypeKey = ref('')
const loadingType = ref(false)
const loadingData = ref(false)

const typeDialog = ref(false)
const typeIsEdit = ref(false)
const typeForm = reactive({ typeKey: '', value: '', remark: '' })

const dataDialog = ref(false)
const dataIsEdit = ref(false)
const dataForm = reactive({ typeKey: '', dataKey: '', value: '', sort: 1, remark: '' })

async function fetchTypes() {
  loadingType.value = true
  try {
    const res = await getDictTypeList({ pageNo: 1, pageSize: 50 })
    typeList.value = res.list || []
    if (typeList.value.length > 0 && !selectedTypeKey.value) {
      selectType(typeList.value[0])
    }
  } finally {
    loadingType.value = false
  }
}

async function selectType(row: DictionaryTypeVO) {
  selectedTypeKey.value = row.typeKey
  await fetchData()
}

async function fetchData() {
  if (!selectedTypeKey.value) return
  loadingData.value = true
  try {
    const res = await getDictDataList({
      pageNo: 1,
      pageSize: 50,
      typeKey: selectedTypeKey.value,
    })
    dataList.value = res.list || []
  } finally {
    loadingData.value = false
  }
}

function openAddType() {
  typeIsEdit.value = false
  Object.assign(typeForm, { typeKey: '', value: '', remark: '' })
  typeDialog.value = true
}

function openEditType(row: DictionaryTypeVO) {
  typeIsEdit.value = true
  Object.assign(typeForm, { typeKey: row.typeKey, value: row.value, remark: row.remark || '' })
  typeDialog.value = true
}

async function submitType() {
  if (typeIsEdit.value) {
    await editDictType(typeForm)
  } else {
    await addDictType(typeForm)
  }
  ElMessage.success('保存成功')
  typeDialog.value = false
  fetchTypes()
}

function openAddData() {
  dataIsEdit.value = false
  Object.assign(dataForm, {
    typeKey: selectedTypeKey.value,
    dataKey: '',
    value: '',
    sort: 1,
    remark: '',
  })
  dataDialog.value = true
}

function openEditData(row: DictionaryDataVo) {
  dataIsEdit.value = true
  Object.assign(dataForm, {
    typeKey: row.typeKey,
    dataKey: row.dataKey,
    value: row.value,
    sort: row.sort ?? 1,
    remark: row.remark || '',
  })
  dataDialog.value = true
}

async function submitData() {
  if (dataIsEdit.value) {
    await editDictData(dataForm)
  } else {
    await addDictData(dataForm)
  }
  ElMessage.success('保存成功')
  dataDialog.value = false
  fetchData()
}

onMounted(fetchTypes)
</script>

<template>
  <el-row :gutter="16">
    <el-col :span="10">
      <el-card shadow="never">
        <template #header>
          <div class="card-head">
            <span>字典类型（点击行联动右侧）</span>
            <el-button type="primary" size="small" @click="openAddType">新增类型</el-button>
          </div>
        </template>
        <el-table
          :data="typeList"
          v-loading="loadingType"
          highlight-current-row
          border
          @row-click="selectType"
        >
          <el-table-column prop="typeKey" label="类型键" />
          <el-table-column prop="value" label="名称" />
          <el-table-column label="操作" width="70">
            <template #default="{ row }">
              <el-button link type="primary" @click.stop="openEditType(row)">编辑</el-button>
            </template>
          </el-table-column>
        </el-table>
      </el-card>
    </el-col>

    <el-col :span="14">
      <el-card shadow="never">
        <template #header>
          <div class="card-head">
            <span>字典数据（当前类型：{{ selectedTypeKey || '-' }}）</span>
            <el-button type="primary" size="small" :disabled="!selectedTypeKey" @click="openAddData">
              新增数据
            </el-button>
          </div>
        </template>
        <el-table :data="dataList" v-loading="loadingData" border stripe>
          <el-table-column prop="dataKey" label="数据键 (dataKey)" />
          <el-table-column prop="value" label="名称" />
          <el-table-column prop="sort" label="排序" width="70" />
          <el-table-column prop="remark" label="备注" />
          <el-table-column label="操作" width="70">
            <template #default="{ row }">
              <el-button link type="primary" @click="openEditData(row)">编辑</el-button>
            </template>
          </el-table-column>
        </el-table>
      </el-card>
    </el-col>
  </el-row>

  <el-dialog v-model="typeDialog" :title="typeIsEdit ? '编辑字典类型' : '新增字典类型'" width="420px">
    <el-form :model="typeForm" label-width="80px">
      <el-form-item label="类型键">
        <el-input v-model="typeForm.typeKey" :disabled="typeIsEdit" />
      </el-form-item>
      <el-form-item label="名称">
        <el-input v-model="typeForm.value" />
      </el-form-item>
      <el-form-item label="备注">
        <el-input v-model="typeForm.remark" />
      </el-form-item>
    </el-form>
    <template #footer>
      <el-button @click="typeDialog = false">取消</el-button>
      <el-button type="primary" @click="submitType">保存</el-button>
    </template>
  </el-dialog>

  <el-dialog v-model="dataDialog" :title="dataIsEdit ? '编辑字典数据' : '新增字典数据'" width="420px">
    <el-form :model="dataForm" label-width="80px">
      <el-form-item label="类型键">
        <el-input v-model="dataForm.typeKey" disabled />
      </el-form-item>
      <el-form-item label="数据键">
        <el-input v-model="dataForm.dataKey" :disabled="dataIsEdit" />
      </el-form-item>
      <el-form-item label="名称">
        <el-input v-model="dataForm.value" />
      </el-form-item>
      <el-form-item label="排序">
        <el-input-number v-model="dataForm.sort" :min="1" />
      </el-form-item>
      <el-form-item label="备注">
        <el-input v-model="dataForm.remark" />
      </el-form-item>
    </el-form>
    <template #footer>
      <el-button @click="dataDialog = false">取消</el-button>
      <el-button type="primary" @click="submitData">保存</el-button>
    </template>
  </el-dialog>
</template>

<style scoped>
.card-head {
  display: flex;
  justify-content: space-between;
  align-items: center;
  font-weight: 600;
}
</style>
