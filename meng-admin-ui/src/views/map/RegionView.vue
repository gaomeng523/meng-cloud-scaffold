<script setup lang="ts">
import { onMounted, ref } from 'vue'
import { getCityPinyinList, getHotCityList, getRegionChildren, type RegionVO } from '@/api/admin'

const hotCities = ref<RegionVO[]>([])
const pinyinMap = ref<Record<string, RegionVO[]>>({})
const selectedCity = ref<RegionVO | null>(null)
const children = ref<RegionVO[]>([])
const loading = ref(false)

async function init() {
  loading.value = true
  try {
    const [hot, py] = await Promise.all([getHotCityList(), getCityPinyinList()])
    hotCities.value = hot || []
    pinyinMap.value = py || {}
  } finally {
    loading.value = false
  }
}

async function handleSelectCity(city: RegionVO) {
  selectedCity.value = city
  children.value = await getRegionChildren(city.id)
}

onMounted(init)
</script>

<template>
  <div v-loading="loading">
    <el-card shadow="never">
      <template #header>
        <span class="title">热门城市（来自 Caffeine + Redis 二级缓存）</span>
      </template>
      <div class="tags">
        <el-tag
          v-for="city in hotCities"
          :key="city.id"
          size="large"
          class="city-tag"
          :type="selectedCity?.id === city.id ? 'primary' : 'info'"
          @click="handleSelectCity(city)"
        >
          {{ city.name }}
        </el-tag>
      </div>
    </el-card>

    <el-row :gutter="16" style="margin-top: 16px">
      <el-col :span="14">
        <el-card shadow="never">
          <template #header>
            <span class="title">按拼音首字母索引（点击城市查看下级区县）</span>
          </template>
          <div class="pinyin-scroll">
            <div v-for="(cities, letter) in pinyinMap" :key="letter" class="letter-group">
              <div class="letter">{{ letter }}</div>
              <div class="tags">
                <el-tag
                  v-for="c in cities"
                  :key="c.id"
                  size="small"
                  class="city-tag"
                  :type="selectedCity?.id === c.id ? 'primary' : 'info'"
                  @click="handleSelectCity(c)"
                >
                  {{ c.name }}
                </el-tag>
              </div>
            </div>
          </div>
        </el-card>
      </el-col>

      <el-col :span="10">
        <el-card shadow="never">
          <template #header>
            <span class="title">
              {{ selectedCity ? `${selectedCity.fullName} 下级区划 (${children.length})` : '点击左侧城市查看区县' }}
            </span>
          </template>
          <el-table :data="children" border size="small" max-height="460">
            <el-table-column prop="id" label="ID" width="80" />
            <el-table-column prop="name" label="名称" />
            <el-table-column prop="pinyin" label="拼音" />
          </el-table>
        </el-card>
      </el-col>
    </el-row>
  </div>
</template>

<style scoped>
.title {
  font-weight: 600;
}
.tags {
  display: flex;
  flex-wrap: wrap;
  gap: 8px;
}
.city-tag {
  cursor: pointer;
}
.pinyin-scroll {
  max-height: 460px;
  overflow-y: auto;
}
.letter-group {
  margin-bottom: 14px;
}
.letter {
  font-weight: 700;
  color: #0284c7;
  margin-bottom: 6px;
}
</style>
