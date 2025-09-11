<template>
  <el-form-item label="活动位置" label-width="90">
    <el-select v-model="activeFloor" placeholder="请选择活动位置" style="width: 300px">
      <el-option
        v-for="dict in activeFloorOptions.filter((item) => item.value !== '')"
        :key="dict.value"
        :label="dict.label"
        :value="dict.value"
      />
    </el-select>
  </el-form-item>
  <TableWithSearchForm
    :columns="baseColumns"
    :data="list[activeFloor]"
    :total="total"
    ref="tableRef"
    label-width="70px"
    searchPaddingLeft="24px"
    :hasPagination="false"
  >
    <template #btn>
      <el-button class="filter-item" type="primary" icon="plus" size="small" @click="handleAdd"
        >新增</el-button
      >
    </template>
    <template #activeImg="scope">
      <div v-if="scope.row && scope.row.activeImg">
        <el-image
          :preview-teleported="true"
          style="width: 60px; height: 60px"
          :src="scope.row.activeImg"
          :preview-src-list="[scope.row.activeImg]"
          :z-index="10000"
        >
        </el-image>
      </div>

      <span v-else>-</span>
    </template>

    <template #activeFloor="scope">
      <EnumTag
        :mapping="activeFloorOptionsMapping"
        name="activeFloor"
        :scope="scope"
        :isSpan="true"
      />
    </template>
    <template #activeJump="scope">
      <EnumTag
        :mapping="activeJumpOptionsMapping"
        name="activeJump"
        :scope="scope"
        :isSpan="true"
      />
    </template>
    <template #activeStatus="scope">
      <el-switch
        v-model="scope.row.activeStatus"
        :active-value="1"
        :inactive-value="0"
        @change="(v) => handleStatusChange(scope.row, v, scope.index)"
      >
      </el-switch>
      <EnumTag
        :mapping="activeStatusOptionsMapping"
        name="activeStatus"
        :scope="scope"
        :isSpan="true"
      />
    </template>

    <template #sort="scope">
      <Input
        v-model="scope.row.sort"
        @input="
          numberFn({
            data: list[activeFloor],
            name: `[${scope.index}].sort`,
            isInt: true
          })
        "
        placeholder="请输入排序"
        @blur="(e) => sortLoseFcous(scope.row, e.target.value, scope.index)"
      />
    </template>

    <template #operation="scope">
      <div class="flex">
        <el-button
          size="small"
          link
          type="primary"
          icon="edit"
          @click="handleUpdate(scope.row, scope.index)"
          >修改</el-button
        >
        <el-button
          v-show="scope.row.activeFloor !== 3"
          size="small"
          link
          type="primary"
          icon="view"
          @click="handleConnect(scope.row, scope.index)"
          >商品配置</el-button
        >
        <el-button
          size="small"
          link
          type="danger"
          icon="delete"
          @click="onDel(scope.row, scope.index)"
          >删除</el-button
        >
      </div>
    </template>
  </TableWithSearchForm>
  <template v-if="activityFormDialogVisible">
    <activityFormDialog
      v-model="activityFormDialogVisible"
      :data="activityFormDialogData"
      :type="type"
      :activeFloorNotDisabled="false"
      :isCache="true"
      :goodsApi="fetchGoodsApi"
      :searchData="{
        ...fetchGoodsData,
        pageSize: 1000,
        pageNum: 1
      }"
      ref="formRef"
      @onSubmit="onSubmitActive"
      @onRefresh="onRefresh"
    />
  </template>

  <template v-if="activeGoodsDialogVisible">
    <activeGoodsDialog
      v-model="activeGoodsDialogVisible"
      :data="activeGoodsDialogData"
      :fetchGoodsApi="fetchGoodsApi"
      :fetchGoodsData="fetchGoodsData"
      @onSubmit="onSubmitGoods"
    />
  </template>
</template>
<script setup>
import { ref, reactive, onMounted, nextTick } from 'vue'
import { columns } from './constants'
import {
  activeFloorOptions,
  activeFloorOptionsMapping,
  activeJumpOptionsMapping,
  activeStatusOptionsMapping,
  getActive
} from '@/apis/distributor/active'
import { tabsActiveOptions } from '@/apis/gift/active'
import useCommonMixins from '@/hooks/useCommonMixins'
import activityFormDialog from './activityFormDialog.vue'
import activeGoodsDialog from './activeGoodsDialog.vue'
const { numberFn } = useCommonMixins()
const props = defineProps(['fetchGoodsData', 'fetchGoodsApi'])
const activeFloor = ref(1)

const total = ref(0)
import { cloneDeep } from 'lodash'
let baseColumns = reactive(cloneDeep(columns))
let list = ref({
  4: [],
  6: [],
  7: [],
  1: []
})

const tableRef = ref()
const onSort = () => {
  list.value[activeFloor.value] = list.value[activeFloor.value].sort((a, b) => a.sort - b.sort)
}
const sortLoseFcous = (row, v, index) => {
  if (index === undefined) return

  onSort()
}
const handleStatusChange = (row, v, index) => {
  if (index === undefined) return

  onSort()
}

const onRefresh = () => {}

/**商品配置按钮操作 */
const activeGoodsDialogVisible = ref(false)
const activeGoodsDialogData = ref()
const handleConnect = (row, index) => {
  activeGoodsDialogData.value = { ...row, index }
  activeGoodsDialogVisible.value = true
}

const activityFormDialogVisible = ref(false)
const activityFormDialogData = ref()
const type = ref()
const formRef = ref()

/** 新增按钮操作 */
const handleAdd = () => {
  activityFormDialogData.value = {
    activeJump: 3,
    activeStatus: 1,
    activeFloor: activeFloor.value,
    activeImg: '',
    sort: 999999,
    activeGoodsList: []
  }
  type.value = 'add'
  activityFormDialogVisible.value = true
}
/** 修改按钮操作 */
const handleUpdate = (row, index) => {
  activityFormDialogData.value = {
    ...row,
    index
  }
  type.value = 'edit'
  activityFormDialogVisible.value = true
}

const onDel = (row, index) => {
  list.value[activeFloor.value].splice(index, 1)
  onSort()
}

const onSubmitGoods = (v) => {
  list.value[activeFloor.value].splice(activeGoodsDialogData.value.index, 1, {
    ...activeGoodsDialogData.value,
    activeGoodsList: v
  })
}

const onSubmitActive = (v) => {
  console.log('>>> onSubmitActive')
  if (type.value === 'add') {
    list.value[activeFloor.value].push({ ...v })
  }
  if (type.value === 'edit') {
    list.value[activeFloor.value].splice(v.index, 1, v)
  }

  onSort()
}

defineExpose({
  getData: () => {
    const _data = list.value

    return cloneDeep(Object.values(_data).flat())
  }
})
</script>
